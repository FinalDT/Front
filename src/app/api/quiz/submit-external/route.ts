import { BlobStorageData } from "@/lib/utils";
import { NextRequest, NextResponse } from "next/server";

// Databricks 응답 타입 정의
interface DatabricksResponse {
  predictions?: number[];
  status?: string;
  message?: string;
  [key: string]: unknown;
}

/**
 * Event Hub로 퀴즈 데이터 전송
 * 서버사이드에서 처리하여 CORS 문제 해결
 */
async function sendToEventHub(blobData: BlobStorageData[]): Promise<boolean> {
  try {
    const connectionString = process.env.NEXT_PUBLIC_EVENT_HUB_CONN_STR;
    const eventHubName = process.env.NEXT_PUBLIC_EVENT_HUB_NAME;

    if (!connectionString || !eventHubName) {
      console.error("Event Hub configuration missing");
      return false;
    }

    // Azure Event Hubs SDK 대신 REST API 사용
    // Connection string 파싱
    const namespace = connectionString.match(/Endpoint=sb:\/\/([^.]+)/)?.[1];
    const sasKey = connectionString.match(/SharedAccessKey=([^;]+)/)?.[1];
    const sasKeyName = connectionString.match(
      /SharedAccessKeyName=([^;]+)/
    )?.[1];

    if (!namespace || !sasKey || !sasKeyName) {
      console.error("Invalid Event Hub connection string");
      return false;
    }

    // Event Hub REST API endpoint
    const endpoint = `https://${namespace}.servicebus.windows.net/${eventHubName}/messages`;

    // SAS Token 생성 (서버사이드에서 안전하게 처리)
    const sasToken = await generateSasToken(
      `https://${namespace}.servicebus.windows.net/${eventHubName}`,
      sasKeyName,
      sasKey,
      60 * 60 // 1시간
    );

    // Event Hub로 전송
    // Azure Event Hub는 배치 전송을 위해 특별한 형식 필요
    const events = blobData.map((item) => ({
      Body: JSON.stringify(item),
    }));

    console.log("🔗 Event Hub request details:", {
      endpoint,
      eventsCount: events.length,
      sampleEvent: events[0],
    });

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: sasToken,
        "Content-Type": "application/vnd.microsoft.servicebus.json",
        Host: `${namespace}.servicebus.windows.net`,
      },
      body: JSON.stringify(events),
    });

    console.log("📡 Event Hub response:", {
      status: response.status,
      statusText: response.statusText,
      ok: response.ok,
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("❌ Event Hub error details:", errorText);
      throw new Error(
        `Event Hub send failed: ${response.status} - ${errorText}`
      );
    }

    console.log("✅ Successfully sent data to Event Hub");
    return true;
  } catch (error) {
    console.error("❌ Failed to send to Event Hub:", error);
    return false;
  }
}

/**
 * Databricks로 퀴즈 데이터 전송
 */
async function sendToDatabricks(
  blobData: BlobStorageData[]
): Promise<DatabricksResponse | null> {
  try {
    const endpoint = process.env.NEXT_PUBLIC_DATABRICKS_ENDPOINT;

    if (!endpoint) {
      console.error("Databricks endpoint missing");
      return null;
    }

    console.log("🔗 Databricks request details:", {
      endpoint,
      recordsCount: blobData.length,
      sampleRecord: blobData[0],
    });

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        dataframe_records: blobData,
      }),
    });

    console.log("📡 Databricks response:", {
      status: response.status,
      statusText: response.statusText,
      ok: response.ok,
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("❌ Databricks error details:", errorText);
      throw new Error(
        `Databricks prediction failed: ${response.status} - ${errorText}`
      );
    }

    const result = await response.json();
    console.log("✅ Successfully received prediction from Databricks:", result);
    return result;
  } catch (error) {
    console.error("❌ Failed to send to Databricks:", error);
    return null;
  }
}

/**
 * SAS Token 생성 (서버사이드)
 */
async function generateSasToken(
  resourceUri: string,
  keyName: string,
  key: string,
  expiresInSeconds: number
): Promise<string> {
  const crypto = await import("crypto");

  // Token 만료 시간 설정
  const expires = Math.ceil(Date.now() / 1000) + expiresInSeconds;

  // 서명할 문자열 생성
  const toSign = encodeURIComponent(resourceUri) + "\n" + expires;

  // HMAC-SHA256으로 서명
  const hmac = crypto.createHmac("sha256", Buffer.from(key, "base64"));
  hmac.update(toSign);
  const signature = hmac.digest("base64");

  // SAS Token 생성
  const token = `SharedAccessSignature sr=${encodeURIComponent(
    resourceUri
  )}&sig=${encodeURIComponent(signature)}&se=${expires}&skn=${keyName}`;

  return token;
}

export async function POST(request: NextRequest) {
  try {
    const { blobData } = await request.json();

    if (!blobData || !Array.isArray(blobData)) {
      return NextResponse.json(
        { error: "Invalid data format", received: typeof blobData },
        { status: 400 }
      );
    }

    console.log("📊 Received quiz data:", {
      records: blobData.length,
      sample: blobData[0],
    });

    // 환경변수 확인
    console.log("🔧 Environment check:", {
      hasEventHubConn: !!process.env.NEXT_PUBLIC_EVENT_HUB_CONN_STR,
      hasEventHubName: !!process.env.NEXT_PUBLIC_EVENT_HUB_NAME,
      hasDatabricksEndpoint: !!process.env.NEXT_PUBLIC_DATABRICKS_ENDPOINT,
      eventHubName: process.env.NEXT_PUBLIC_EVENT_HUB_NAME,
      databricksEndpoint:
        process.env.NEXT_PUBLIC_DATABRICKS_ENDPOINT?.substring(0, 50) + "...",
    });

    // 병렬로 Event Hub와 Databricks에 전송
    const [eventHubResult, databricksResult] = await Promise.allSettled([
      sendToEventHub(blobData),
      sendToDatabricks(blobData),
    ]);

    const response = {
      success: true,
      eventHub: {
        status: eventHubResult.status,
        value:
          eventHubResult.status === "fulfilled" ? eventHubResult.value : null,
        error:
          eventHubResult.status === "rejected"
            ? eventHubResult.reason?.message
            : null,
      },
      databricks: {
        status: databricksResult.status,
        value:
          databricksResult.status === "fulfilled"
            ? databricksResult.value
            : null,
        error:
          databricksResult.status === "rejected"
            ? databricksResult.reason?.message
            : null,
      },
      message: "Data processing completed",
    };

    // 로그 출력
    console.log("📤 External services response:", response);

    // 하나라도 성공하면 성공으로 처리
    if (
      eventHubResult.status === "fulfilled" ||
      databricksResult.status === "fulfilled"
    ) {
      return NextResponse.json(response);
    } else {
      return NextResponse.json(
        {
          ...response,
          success: false,
          message: "All external services failed",
        },
        { status: 207 } // Partial success status code
      );
    }
  } catch (error) {
    console.error("❌ API Error:", error);
    return NextResponse.json(
      {
        error: "Internal server error",
        details: error instanceof Error ? error.message : "Unknown error",
        stack:
          process.env.NODE_ENV === "development"
            ? error instanceof Error
              ? error.stack
              : undefined
            : undefined,
      },
      { status: 500 }
    );
  }
}

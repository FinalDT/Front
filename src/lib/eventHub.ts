// Event Hub와 Databricks 전송 로직

import { BlobStorageData } from './utils';

/**
 * Event Hub로 퀴즈 데이터 전송
 * 6개 문제 데이터를 한번에 전송
 */
export async function sendToEventHub(blobData: BlobStorageData[]): Promise<boolean> {
  try {
    const connectionString = process.env.NEXT_PUBLIC_EVENT_HUB_CONN_STR;
    const eventHubName = process.env.NEXT_PUBLIC_EVENT_HUB_NAME;

    if (!connectionString || !eventHubName) {
      console.error('❌ Event Hub configuration missing');
      return false;
    }

    // Event Hub REST API endpoint 생성
    const namespace = connectionString.match(/Endpoint=sb:\/\/([^.]+)/)?.[1];
    const sasKey = connectionString.match(/SharedAccessKey=([^;]+)/)?.[1];
    const sasKeyName = connectionString.match(/SharedAccessKeyName=([^;]+)/)?.[1];

    if (!namespace || !sasKey || !sasKeyName) {
      console.error('❌ Invalid Event Hub connection string');
      return false;
    }

    // SAS Token 생성
    const sasToken = createSasToken(
      `https://${namespace}.servicebus.windows.net/${eventHubName}`,
      sasKeyName,
      sasKey
    );

    // Event Hub REST API URL
    const url = `https://${namespace}.servicebus.windows.net/${eventHubName}/messages`;

    // 데이터를 NDJSON 형식으로 변환 (각 줄이 하나의 JSON 객체)
    const ndjsonData = blobData
      .map(item => JSON.stringify(item))
      .join('\n');

    // Event Hub로 전송
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': sasToken,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        records: blobData
      })
    });

    if (!response.ok) {
      throw new Error(`Event Hub send failed: ${response.status}`);
    }

    console.log('✅ Successfully sent data to Event Hub');
    return true;
  } catch (error) {
    console.error('❌ Failed to send to Event Hub:', error);
    return false;
  }
}

/**
 * Databricks로 퀴즈 데이터 전송 (실시간 점수 예측)
 */
export async function sendToDatabricks(blobData: BlobStorageData[]): Promise<any> {
  try {
    const endpoint = process.env.NEXT_PUBLIC_DATABRICKS_ENDPOINT;

    if (!endpoint) {
      console.error('❌ Databricks endpoint missing');
      return null;
    }

    // Databricks 모델이 요구하는 형식으로 변환
    const databricksPayload = {
      dataframe_records: blobData
    };

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(databricksPayload)
    });

    if (!response.ok) {
      throw new Error(`Databricks prediction failed: ${response.status}`);
    }

    const result = await response.json();
    console.log('✅ Successfully received prediction from Databricks:', result);
    return result;
  } catch (error) {
    console.error('❌ Failed to send to Databricks:', error);
    return null;
  }
}

/**
 * SAS Token 생성 헬퍼 함수
 */
function createSasToken(resourceUri: string, keyName: string, key: string): string {
  const expiry = Math.floor(Date.now() / 1000) + 3600; // 1시간 후 만료
  const stringToSign = encodeURIComponent(resourceUri) + '\n' + expiry;

  // HMAC-SHA256 서명 생성 (브라우저에서는 Web Crypto API 사용 필요)
  // 임시로 Bearer token 형식 사용
  return `SharedAccessSignature sr=${encodeURIComponent(resourceUri)}&sig=${encodeURIComponent(key)}&se=${expiry}&skn=${keyName}`;
}

/**
 * 퀴즈 완료 후 모든 외부 서비스로 데이터 전송
 * Next.js API Route를 통해 서버사이드에서 처리
 */
export async function sendQuizDataToExternalServices(blobData: BlobStorageData[]): Promise<void> {
  try {
    console.log('📤 Sending quiz data to external services:', {
      records: blobData.length,
      sample: blobData[0]
    });

    const response = await fetch('/api/quiz/submit-external', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ blobData })
    });

    const result = await response.json();

    // 상세한 결과 로깅
    if (result.eventHub?.status === 'fulfilled') {
      console.log('✅ Event Hub 전송 성공');
    } else if (result.eventHub?.error) {
      console.warn('⚠️ Event Hub 전송 실패:', result.eventHub.error);
    }

    if (result.databricks?.status === 'fulfilled') {
      console.log('✅ Databricks 예측 완료:', result.databricks.value);
    } else if (result.databricks?.error) {
      console.warn('⚠️ Databricks 전송 실패:', result.databricks.error);
    }

    console.log('📊 External services full response:', result);

    // 500 에러가 아니면 성공으로 처리
    if (!response.ok && response.status >= 500) {
      console.error('❌ Server error:', result);
    }
  } catch (error) {
    console.error('❌ Failed to send to external services:', error);
    // 에러가 발생해도 사용자 경험에 영향 없도록 처리
  }
}
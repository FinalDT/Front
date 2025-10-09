import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { grade } = await request.json();

    // 환경변수에서 API 엔드포인트 가져오기
    const baseUrl = process.env.NEXT_PUBLIC_QUESTION_API_URL || 'http://localhost:7071';
    const endpoint = process.env.NEXT_PUBLIC_CREATE_QUESTIONS_ENDPOINT || '/create_by_view_rag_personalized';
    const apiUrl = `${baseUrl}${endpoint}`;

    console.log('🔍 서버사이드 API 요청:', {
      baseUrl,
      endpoint,
      apiUrl,
      grade
    });

    // 백엔드 API에 요청 (프론트에서 받은 한국학년 그대로 전송)
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        grade: grade
      }),
    });

    console.log('📡 백엔드 API 응답:', {
      status: response.status,
      statusText: response.statusText,
      ok: response.ok
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ 백엔드 API 에러:', errorText);
      return NextResponse.json(
        {
          success: false,
          error: `백엔드 API 요청 실패: ${response.status} ${response.statusText}`,
          details: errorText
        },
        { status: response.status }
      );
    }

    const result = await response.json();
    console.log('✅ 백엔드 API 성공:', result);

    return NextResponse.json({
      success: true,
      data: result
    });

  } catch (error) {
    console.error('❌ 서버사이드 API 에러:', error);
    return NextResponse.json(
      {
        success: false,
        error: '서버 내부 오류가 발생했습니다.',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    eventHub: {
      hasConnStr: !!process.env.NEXT_PUBLIC_EVENT_HUB_CONN_STR,
      hasName: !!process.env.NEXT_PUBLIC_EVENT_HUB_NAME,
      connStrLength: process.env.NEXT_PUBLIC_EVENT_HUB_CONN_STR?.length || 0,
      name: process.env.NEXT_PUBLIC_EVENT_HUB_NAME
    },
    databricks: {
      hasEndpoint: !!process.env.NEXT_PUBLIC_DATABRICKS_ENDPOINT,
      endpointLength: process.env.NEXT_PUBLIC_DATABRICKS_ENDPOINT?.length || 0,
      endpointPreview: process.env.NEXT_PUBLIC_DATABRICKS_ENDPOINT?.substring(0, 50)
    },
    nodeEnv: process.env.NODE_ENV
  });
}
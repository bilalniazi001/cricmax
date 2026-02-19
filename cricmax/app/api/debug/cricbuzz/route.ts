// app/api/debug/cricbuzz/route.ts
import { NextResponse } from 'next/server';

const CRICBUZZ_API = 'https://cricbuzz-cricket.p.rapidapi.com/matches/v1/current';
const RAPIDAPI_HOST = 'cricbuzz-cricket.p.rapidapi.com';
const RAPIDAPI_KEY = process.env.NEXT_PUBLIC_RAPIDAPI_KEY || 'bb5eaad43fmshd1ae3db64a7fa10p122b37jsn6d675ab2b399';

export async function GET() {
  const debugInfo = {
    timestamp: new Date().toISOString(),
    apiUrl: CRICBUZZ_API,
    apiKey: RAPIDAPI_KEY ? `${RAPIDAPI_KEY.substring(0, 10)}...${RAPIDAPI_KEY.substring(-10)}` : 'NOT SET',
    apiHost: RAPIDAPI_HOST,
  };

  try {
    console.log(' [Debug] Testing Cricbuzz API...');

    const response = await fetch(CRICBUZZ_API, {
      method: 'GET',
      headers: {
        'x-rapidapi-host': RAPIDAPI_HOST,
        'x-rapidapi-key': RAPIDAPI_KEY,
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    });

    const responseData = {
      status: response.status,
      statusText: response.statusText,
      headers: {
        contentType: response.headers.get('content-type'),
        contentLength: response.headers.get('content-length'),
      },
    };

    const rawText = await response.text();
    let jsonData = null;

    try {
      jsonData = JSON.parse(rawText);
    } catch (e) {
      jsonData = { parseError: 'Could not parse JSON', length: rawText.length };
    }

    return NextResponse.json({
      debug: debugInfo,
      response: responseData,
      data: typeof jsonData === 'string' ? jsonData.substring(0, 500) : jsonData,
    });
  } catch (error: any) {
    return NextResponse.json({
      debug: debugInfo,
      error: {
        name: error.name,
        message: error.message,
        code: error.code,
      },
    });
  }
}

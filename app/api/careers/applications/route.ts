import { NextResponse } from 'next/server'

const APPLICATIONS_API = 'https://careers.zayvoratech.com/api/applications'

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const response = await fetch(APPLICATIONS_API, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    })

    const data = await response.json()

    return NextResponse.json(data, {
      status: response.ok ? 200 : response.status,
      statusText: response.statusText,
    })
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Unable to submit application.',
      },
      { status: 502 }
    )
  }
}
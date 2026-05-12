import { NextResponse } from 'next/server'

const CAREERS_API = 'https://careers.zayvoratech.com/api/jobs'

export async function GET() {
  try {
    const response = await fetch(CAREERS_API, {
      method: 'GET',
      next: { revalidate: 60 },
    })

    const data = await response.json()
    return NextResponse.json(data, {
      status: response.ok ? 200 : response.status,
      statusText: response.statusText,
    })
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Unable to fetch job listings.',
      },
      { status: 502 }
    )
  }
}

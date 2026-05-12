import { NextResponse } from 'next/server'

const CAREERS_API = 'https://careers.zayvoratech.com/api/jobs'

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  try {
    const response = await fetch(`${CAREERS_API}/${id}`, {
      method: 'GET',
      next: { revalidate: 60 },
    })

    if (response.ok) {
      const data = await response.json()
      return NextResponse.json(data)
    }

    const fallback = await fetch(CAREERS_API, {
      method: 'GET',
      next: { revalidate: 60 },
    })
    if (!fallback.ok) {
      return NextResponse.json(
        { error: 'Unable to load job details.' },
        { status: fallback.status }
      )
    }

    const jobs = await fallback.json()
    const found = Array.isArray(jobs)
      ? jobs.find((job) => `${job.id}` === `${id}`)
      : null

    if (!found) {
      return NextResponse.json({ error: 'Job not found.' }, { status: 404 })
    }

    return NextResponse.json(found)
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unable to load job details.' },
      { status: 502 }
    )
  }
}

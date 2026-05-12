import { NextResponse, NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, preferredTime, message } = body

    // Validate required fields
    if (!name || !email || !phone || !preferredTime) {
      return NextResponse.json(
        { error: 'Missing required fields: name, email, phone, preferredTime' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      )
    }

    // Validate phone format (basic validation)
    if (phone.replace(/\D/g, '').length < 10) {
      return NextResponse.json(
        { error: 'Phone number must be at least 10 digits' },
        { status: 400 }
      )
    }

    // Create appointment
    const appointment = await prisma.appointment.create({
      data: {
        name: name.trim(),
        email: email.toLowerCase().trim(),
        phone: phone.trim(),
        preferredTime: new Date(preferredTime),
        message: message?.trim() || null,
        status: 'PENDING' as any,
      },
    })

    return NextResponse.json(
      {
        success: true,
        message: 'Appointment created successfully',
        appointmentId: appointment.id,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Appointment creation error:', error)
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    const errorDetails = error instanceof Error ? error.stack : JSON.stringify(error)
    
    console.error('Full error details:', errorDetails)
    
    return NextResponse.json(
      { 
        error: 'Failed to create appointment', 
        details: errorMessage,
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    const appointments = await prisma.appointment.findMany({
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json(appointments)
  } catch (error) {
    console.error('Appointments GET Error:', error)
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json(
      { error: 'Failed to fetch appointments', details: errorMessage },
      { status: 500 }
    )
  }
}

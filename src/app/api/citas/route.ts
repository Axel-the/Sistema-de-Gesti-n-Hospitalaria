import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const date = searchParams.get('date')
    const doctorId = searchParams.get('doctorId')
    const patientId = searchParams.get('patientId')
    
    let whereClause: any = {}
    
    if (date) {
      const startDate = new Date(date)
      startDate.setHours(0, 0, 0, 0)
      const endDate = new Date(date)
      endDate.setHours(23, 59, 59, 999)
      
      whereClause.date = {
        gte: startDate,
        lte: endDate
      }
    }
    
    if (doctorId) {
      whereClause.doctorId = doctorId
    }
    
    if (patientId) {
      whereClause.patientId = patientId
    }
    
    const appointments = await db.appointment.findMany({
      where: whereClause,
      include: {
        patient: true,
        doctor: {
          include: {
            user: true
          }
        },
        user: true
      },
      orderBy: {
        date: 'asc'
      }
    })

    return NextResponse.json(appointments)
  } catch (error) {
    console.error('Error fetching appointments:', error)
    return NextResponse.json(
      { error: 'Error al obtener citas' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Convertir fecha y hora a DateTime
    const appointmentDateTime = new Date(`${body.date}T${body.time}`)
    
    const appointment = await db.appointment.create({
      data: {
        patientId: body.patientId,
        doctorId: body.doctorId,
        userId: body.userId,
        date: appointmentDateTime,
        time: appointmentDateTime,
        duration: body.duration || 30,
        status: body.status || 'SCHEDULED',
        reason: body.reason || null,
        notes: body.notes || null
      },
      include: {
        patient: true,
        doctor: {
          include: {
            user: true
          }
        },
        user: true
      }
    })

    return NextResponse.json(appointment, { status: 201 })
  } catch (error) {
    console.error('Error creating appointment:', error)
    return NextResponse.json(
      { error: 'Error al crear cita' },
      { status: 500 }
    )
  }
}
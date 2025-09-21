import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const patientId = searchParams.get('patientId')
    const doctorId = searchParams.get('doctorId')
    
    let whereClause: any = {}
    
    if (patientId) {
      whereClause.patientId = patientId
    }
    
    if (doctorId) {
      whereClause.doctorId = doctorId
    }
    
    const medicalRecords = await db.medicalRecord.findMany({
      where: whereClause,
      include: {
        patient: true,
        doctor: {
          include: {
            user: true
          }
        },
        user: true,
        appointment: true
      },
      orderBy: {
        date: 'desc'
      }
    })

    return NextResponse.json(medicalRecords)
  } catch (error) {
    console.error('Error fetching medical records:', error)
    return NextResponse.json(
      { error: 'Error al obtener historiales clínicos' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const medicalRecord = await db.medicalRecord.create({
      data: {
        patientId: body.patientId,
        doctorId: body.doctorId,
        userId: body.userId,
        appointmentId: body.appointmentId || null,
        diagnosis: body.diagnosis,
        symptoms: body.symptoms || null,
        treatment: body.treatment || null,
        prescription: body.prescription || null,
        notes: body.notes || null,
        followUp: body.followUp ? new Date(body.followUp) : null
      },
      include: {
        patient: true,
        doctor: {
          include: {
            user: true
          }
        },
        user: true,
        appointment: true
      }
    })

    return NextResponse.json(medicalRecord, { status: 201 })
  } catch (error) {
    console.error('Error creating medical record:', error)
    return NextResponse.json(
      { error: 'Error al crear historial clínico' },
      { status: 500 }
    )
  }
}
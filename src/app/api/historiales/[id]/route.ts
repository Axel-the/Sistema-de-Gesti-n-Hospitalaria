import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const medicalRecord = await db.medicalRecord.findUnique({
      where: {
        id: params.id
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

    if (!medicalRecord) {
      return NextResponse.json(
        { error: 'Historial clínico no encontrado' },
        { status: 404 }
      )
    }

    return NextResponse.json(medicalRecord)
  } catch (error) {
    console.error('Error fetching medical record:', error)
    return NextResponse.json(
      { error: 'Error al obtener historial clínico' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    
    const medicalRecord = await db.medicalRecord.update({
      where: {
        id: params.id
      },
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

    return NextResponse.json(medicalRecord)
  } catch (error) {
    console.error('Error updating medical record:', error)
    return NextResponse.json(
      { error: 'Error al actualizar historial clínico' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await db.medicalRecord.delete({
      where: {
        id: params.id
      }
    })

    return NextResponse.json({ message: 'Historial clínico eliminado correctamente' })
  } catch (error) {
    console.error('Error deleting medical record:', error)
    return NextResponse.json(
      { error: 'Error al eliminar historial clínico' },
      { status: 500 }
    )
  }
}
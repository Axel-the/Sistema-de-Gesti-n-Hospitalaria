import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const appointment = await db.appointment.findUnique({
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
        medicalRecords: true,
        invoices: true
      }
    })

    if (!appointment) {
      return NextResponse.json(
        { error: 'Cita no encontrada' },
        { status: 404 }
      )
    }

    return NextResponse.json(appointment)
  } catch (error) {
    console.error('Error fetching appointment:', error)
    return NextResponse.json(
      { error: 'Error al obtener cita' },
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
    
    let updateData: any = {
      patientId: body.patientId,
      doctorId: body.doctorId,
      userId: body.userId,
      duration: body.duration,
      status: body.status,
      reason: body.reason,
      notes: body.notes
    }
    
    // Si se proporciona nueva fecha y hora, actualizarlas
    if (body.date && body.time) {
      const appointmentDateTime = new Date(`${body.date}T${body.time}`)
      updateData.date = appointmentDateTime
      updateData.time = appointmentDateTime
    }
    
    const appointment = await db.appointment.update({
      where: {
        id: params.id
      },
      data: updateData,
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

    return NextResponse.json(appointment)
  } catch (error) {
    console.error('Error updating appointment:', error)
    return NextResponse.json(
      { error: 'Error al actualizar cita' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await db.appointment.delete({
      where: {
        id: params.id
      }
    })

    return NextResponse.json({ message: 'Cita eliminada correctamente' })
  } catch (error) {
    console.error('Error deleting appointment:', error)
    return NextResponse.json(
      { error: 'Error al eliminar cita' },
      { status: 500 }
    )
  }
}
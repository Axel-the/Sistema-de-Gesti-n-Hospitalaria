import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const invoice = await db.invoice.findUnique({
      where: {
        id: params.id
      },
      include: {
        patient: true,
        user: true,
        appointment: true,
        items: {
          include: {
            service: true
          }
        }
      }
    })

    if (!invoice) {
      return NextResponse.json(
        { error: 'Factura no encontrada' },
        { status: 404 }
      )
    }

    return NextResponse.json(invoice)
  } catch (error) {
    console.error('Error fetching invoice:', error)
    return NextResponse.json(
      { error: 'Error al obtener factura' },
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
    
    // Actualizar la factura
    const invoice = await db.invoice.update({
      where: {
        id: params.id
      },
      data: {
        patientId: body.patientId,
        userId: body.userId,
        appointmentId: body.appointmentId || null,
        total: body.total,
        status: body.status,
        paymentMethod: body.paymentMethod || null,
        notes: body.notes || null
      }
    })
    
    // Si hay nuevos ítems, eliminar los existentes y crear los nuevos
    if (body.items && body.items.length > 0) {
      await db.invoiceItem.deleteMany({
        where: {
          invoiceId: params.id
        }
      })
      
      await db.invoiceItem.createMany({
        data: body.items.map((item: any) => ({
          invoiceId: params.id,
          serviceId: item.serviceId,
          quantity: item.quantity,
          price: item.price,
          subtotal: item.subtotal
        }))
      })
    }
    
    // Obtener la factura actualizada
    const updatedInvoice = await db.invoice.findUnique({
      where: {
        id: params.id
      },
      include: {
        patient: true,
        user: true,
        appointment: true,
        items: {
          include: {
            service: true
          }
        }
      }
    })

    return NextResponse.json(updatedInvoice)
  } catch (error) {
    console.error('Error updating invoice:', error)
    return NextResponse.json(
      { error: 'Error al actualizar factura' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Eliminar los ítems de la factura primero
    await db.invoiceItem.deleteMany({
      where: {
        invoiceId: params.id
      }
    })
    
    // Eliminar la factura
    await db.invoice.delete({
      where: {
        id: params.id
      }
    })

    return NextResponse.json({ message: 'Factura eliminada correctamente' })
  } catch (error) {
    console.error('Error deleting invoice:', error)
    return NextResponse.json(
      { error: 'Error al eliminar factura' },
      { status: 500 }
    )
  }
}
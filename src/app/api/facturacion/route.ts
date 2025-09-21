import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const patientId = searchParams.get('patientId')
    const status = searchParams.get('status')
    
    let whereClause: any = {}
    
    if (patientId) {
      whereClause.patientId = patientId
    }
    
    if (status) {
      whereClause.status = status
    }
    
    const invoices = await db.invoice.findMany({
      where: whereClause,
      include: {
        patient: true,
        user: true,
        appointment: true,
        items: {
          include: {
            service: true
          }
        }
      },
      orderBy: {
        date: 'desc'
      }
    })

    return NextResponse.json(invoices)
  } catch (error) {
    console.error('Error fetching invoices:', error)
    return NextResponse.json(
      { error: 'Error al obtener facturas' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Crear la factura
    const invoice = await db.invoice.create({
      data: {
        patientId: body.patientId,
        userId: body.userId,
        appointmentId: body.appointmentId || null,
        total: body.total,
        status: body.status || 'PENDING',
        paymentMethod: body.paymentMethod || null,
        notes: body.notes || null
      }
    })
    
    // Crear los ítems de la factura
    if (body.items && body.items.length > 0) {
      await db.invoiceItem.createMany({
        data: body.items.map((item: any) => ({
          invoiceId: invoice.id,
          serviceId: item.serviceId,
          quantity: item.quantity,
          price: item.price,
          subtotal: item.subtotal
        }))
      })
    }
    
    // Obtener la factura completa con sus ítems
    const completeInvoice = await db.invoice.findUnique({
      where: {
        id: invoice.id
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

    return NextResponse.json(completeInvoice, { status: 201 })
  } catch (error) {
    console.error('Error creating invoice:', error)
    return NextResponse.json(
      { error: 'Error al crear factura' },
      { status: 500 }
    )
  }
}
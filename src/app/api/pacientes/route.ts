import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search')
    
    let patients
    if (search) {
      patients = await db.patient.findMany({
        where: {
          OR: [
            {
              firstName: {
                contains: search,
                mode: 'insensitive'
              }
            },
            {
              lastName: {
                contains: search,
                mode: 'insensitive'
              }
            },
            {
              email: {
                contains: search,
                mode: 'insensitive'
              }
            }
          ],
          isActive: true
        },
        include: {
          appointments: {
            take: 1,
            orderBy: {
              date: 'desc'
            }
          }
        }
      })
    } else {
      patients = await db.patient.findMany({
        where: {
          isActive: true
        },
        include: {
          appointments: {
            take: 1,
            orderBy: {
              date: 'desc'
            }
          }
        },
        orderBy: {
          createdAt: 'desc'
        }
      })
    }

    return NextResponse.json(patients)
  } catch (error) {
    console.error('Error fetching patients:', error)
    return NextResponse.json(
      { error: 'Error al obtener pacientes' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const patient = await db.patient.create({
      data: {
        firstName: body.firstName,
        lastName: body.lastName,
        email: body.email || null,
        phone: body.phone || null,
        address: body.address || null,
        dateOfBirth: new Date(body.dateOfBirth),
        gender: body.gender,
        bloodType: body.bloodType || null,
        allergies: body.allergies || null,
        emergencyContact: body.emergencyContact || null
      }
    })

    return NextResponse.json(patient, { status: 201 })
  } catch (error) {
    console.error('Error creating patient:', error)
    return NextResponse.json(
      { error: 'Error al crear paciente' },
      { status: 500 }
    )
  }
}
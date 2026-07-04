import { NextRequest } from 'next/server'
import { getDb } from '@/lib/db'
import { auth } from '@/lib/auth'
import { headers } from 'next/headers'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, phone, email, exam, batch, message } = body

    if (!name || !phone) {
      return Response.json(
        { error: 'Name and phone are required' },
        { status: 400 }
      )
    }

    const db = await getDb()
    const collection = db.collection('counselling_leads')

    const lead = {
      name,
      phone,
      email: email || '',
      exam: exam || '',
      batch: batch || '',
      message: message || '',
      status: 'new',
      source: 'website',
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const result = await collection.insertOne(lead)

    return Response.json(
      { success: true, id: result.insertedId },
      { status: 201 }
    )
  } catch (error) {
    console.error('Error saving counselling lead:', error)
    return Response.json(
      { error: 'Failed to save lead' },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    // Check if user is authenticated and is admin
    const session = await auth.api.getSession({
      headers: await headers(),
    })

    if (!session || session.user.role !== 'admin') {
      return Response.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const db = await getDb()
    const collection = db.collection('counselling_leads')
    const leads = await collection
      .find({})
      .sort({ createdAt: -1 })
      .toArray()

    return Response.json({ leads })
  } catch (error) {
    console.error('Error fetching counselling leads:', error)
    return Response.json(
      { error: 'Failed to fetch leads' },
      { status: 500 }
    )
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    })

    if (!session || session.user.role !== 'admin') {
      return Response.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { id, status, notes } = body

    if (!id || !status) {
      return Response.json(
        { error: 'ID and status are required' },
        { status: 400 }
      )
    }

    const db = await getDb()
    const { ObjectId } = await import('mongodb')
    const collection = db.collection('counselling_leads')

    const updateFields: Record<string, unknown> = {
      status,
      updatedAt: new Date(),
    }
    if (notes !== undefined) {
      updateFields.notes = notes
    }

    await collection.updateOne(
      { _id: new ObjectId(id) },
      { $set: updateFields }
    )

    return Response.json({ success: true })
  } catch (error) {
    console.error('Error updating lead:', error)
    return Response.json(
      { error: 'Failed to update lead' },
      { status: 500 }
    )
  }
}

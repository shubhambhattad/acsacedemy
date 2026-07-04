import { NextRequest } from 'next/server'
import { getDb } from '@/lib/db'
import { auth } from '@/lib/auth'
import { headers } from 'next/headers'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userInfo, results, answers } = body

    if (!userInfo || !userInfo.name || !userInfo.mobile) {
      return Response.json(
        { error: 'User info with name and mobile is required' },
        { status: 400 }
      )
    }

    const db = await getDb()
    const collection = db.collection('assessment_submissions')

    const submission = {
      userInfo: {
        name: userInfo.name,
        mobile: userInfo.mobile,
        email: userInfo.email || '',
        city: userInfo.city || '',
        qualification: userInfo.qualification || '',
        targetExam: userInfo.targetExam || '',
        challenge: userInfo.challenge || '',
      },
      results: results || null,
      answers: answers || [],
      source: 'website',
      createdAt: new Date(),
    }

    const result = await collection.insertOne(submission)

    return Response.json(
      { success: true, id: result.insertedId },
      { status: 201 }
    )
  } catch (error) {
    console.error('Error saving assessment submission:', error)
    return Response.json(
      { error: 'Failed to save submission' },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    })

    if (!session || session.user.role !== 'admin') {
      return Response.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const db = await getDb()
    const collection = db.collection('assessment_submissions')
    const submissions = await collection
      .find({})
      .sort({ createdAt: -1 })
      .toArray()

    return Response.json({ submissions })
  } catch (error) {
    console.error('Error fetching assessment submissions:', error)
    return Response.json(
      { error: 'Failed to fetch submissions' },
      { status: 500 }
    )
  }
}

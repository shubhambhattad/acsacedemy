import { betterAuth } from 'better-auth'
import { mongodbAdapter } from 'better-auth/adapters/mongodb'
import { admin } from 'better-auth/plugins'
import { MongoClient } from 'mongodb'

const uri = process.env.MONGODB_URI!
const client = new MongoClient(uri)
const db = client.db()

const PROD_URL = 'https://www.acsacademy.co.in'

export const auth = betterAuth({
  // Production always uses the real domain (Google redirect URI must be
  // https://www.acsacademy.co.in/api/auth/callback/google).
  baseURL: process.env.NODE_ENV === 'production' ? PROD_URL : (process.env.BETTER_AUTH_URL || 'http://localhost:3000'),
  trustedOrigins: [
    PROD_URL,
    'https://acsacademy.co.in',
    'https://acsacedemy.vercel.app',
    'http://localhost:3000',
    'http://localhost:3123',
  ],
  database: mongodbAdapter(db),
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
  },
  plugins: [
    admin(),
  ],
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24, // 1 day
  },
})

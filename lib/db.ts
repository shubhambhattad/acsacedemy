import { MongoClient } from 'mongodb'

if (!process.env.MONGODB_URI) {
  throw new Error('MONGODB_URI environment variable is not set')
}

const uri = process.env.MONGODB_URI
const options = {}

let client: MongoClient
let clientPromise: Promise<MongoClient>

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined
}

if (process.env.NODE_ENV === 'development') {
  // In development, use a global variable to preserve the value across module reloads caused by HMR
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri, options)
    global._mongoClientPromise = client.connect()
    global._mongoClientPromise.catch((err) => console.error('[mongodb] connection failed:', err?.message))
  }
  clientPromise = global._mongoClientPromise
} else {
  // In production, create a new client
  client = new MongoClient(uri, options)
  clientPromise = client.connect()
  // Log instead of crashing the process (e.g. during `next build`) if the DB is unreachable.
  clientPromise.catch((err) => console.error('[mongodb] connection failed:', err?.message))
}

export default clientPromise

export async function getDb() {
  const client = await clientPromise
  return client.db()
}

export async function getMongoClient() {
  return clientPromise
}

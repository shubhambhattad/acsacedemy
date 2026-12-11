import { createAuthClient } from 'better-auth/react'
import { adminClient } from 'better-auth/client/plugins'

// No baseURL: the client talks to /api/auth on whatever domain the page is
// served from, so the session cookie is always set on that same domain.
export const authClient = createAuthClient({
  plugins: [
    adminClient(),
  ],
})

export const {
  useSession,
  signIn,
  signUp,
  signOut,
} = authClient

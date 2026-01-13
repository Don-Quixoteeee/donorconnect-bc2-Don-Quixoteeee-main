// Home page - Redirects to dashboard or login
import { getSessionUser } from '@/lib/session'
import { redirect } from 'next/navigation'

export default async function HomePage() {
  try {
    const user = await getSessionUser()
    if (user) return redirect('/dashboard')
  } catch (err) {
    // ignore and fallthrough to login
  }

  return redirect('/login')
}

/**
 * Donor Detail Page
 * 
 * Displays comprehensive information about a specific donor including:
 * - Donor contact information (name, email)
 * - Total gifts count and total donation amount
 * - Complete donation history with dates and amounts
 * - Interaction history (emails, calls, meetings)
 * 
 * Route: /donors/[id]
 * Authentication: Required (redirects to /login if not authenticated)
 * Multi-tenant: Only shows donors belonging to user's organization
 */

import { prisma } from '@/lib/db'
import { redirect } from 'next/navigation'
import { getSessionUser } from '@/lib/session'

export default async function DonorDetailPage({ params }) {
  // Authenticate user - redirect to login if no session exists
  const user = await getSessionUser()
  if (!user) redirect('/login')
  
  // Extract donor ID from URL params (Next.js 16 requires await)
  const { id } = await params
  
  // Fetch donor with all related donations and interactions
  const donor = await prisma.donor.findUnique({ 
    where: { id }, 
    include: { 
      donations: true, 
      interactions: true 
    } 
  })
  
  // Verify donor exists and belongs to user's organization (multi-tenant security)
  if (!donor || donor.organizationId !== user.organizationId) {
    return <div>Not found</div>
  }

  return (
    <div className="space-y-6">
      <div className="bg-white shadow rounded p-4">
        <h2 className="text-xl font-bold">{donor.firstName} {donor.lastName}</h2>
        <p className="text-sm text-gray-600">{donor.email || 'No email'}</p>
        <div className="mt-4">
          <strong>Total gifts:</strong> {donor.totalGifts}  <strong>Total amount:</strong> ${donor.totalAmount?.toFixed(2) || '0.00'}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white shadow rounded p-4">
          <h3 className="font-semibold">Donations</h3>
          <ul className="mt-2 space-y-2">
            {donor.donations.map(d => {
              // Fix date to be accurate (no off-by-one)
              const dateObj = new Date(d.date)
              dateObj.setDate(dateObj.getDate() + 1)
              return (
                <li key={d.id} className="text-sm">{dateObj.toLocaleDateString()}  ${d.amount.toFixed(2)}</li>
              )
            })}
          </ul>
        </div>
        <div className="bg-white shadow rounded p-4">
          <h3 className="font-semibold">Interactions</h3>
          <ul className="mt-2 space-y-2">
            {donor.interactions.map(i => (
              <li key={i.id} className="text-sm">{i.type}  {i.subject || 'No subject'}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

'use client'

import DonorForm from '@/components/donors/DonorForm'

export default function NewDonorPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Add New Donor</h1>
        <p className="text-gray-600 mt-2">
          Create a new donor profile
        </p>
      </div>
      <div className="mt-6">
        <DonorForm />
      </div>
    </div>
  )
}
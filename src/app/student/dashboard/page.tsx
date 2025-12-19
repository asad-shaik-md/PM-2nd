'use client'

import { logout } from '@/app/auth/actions'
import { Button } from '@/components/ui/button'

export default function StudentDashboard() {
  return (
    <div className="min-h-screen bg-[#0d1210] p-8 text-white">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-[#4ade80]">Student Dashboard</h1>
        <form action={logout}>
           <Button variant="secondary" type="submit">Sign Out</Button>
        </form>
      </div>

      <div className="grid gap-6">
        <div className="rounded-xl border border-[#2d3633] bg-[#1c2421] p-6">
            <h2 className="text-xl font-semibold mb-4">Welcome, Student</h2>
            <p className="text-gray-400">This is a placeholder for the student dashboard functionality.</p>
        </div>
      </div>
    </div>
  )
}

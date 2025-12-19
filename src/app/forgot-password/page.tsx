'use client'

import Link from 'next/link'
import { forgotPassword } from '../auth/actions'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import { Mail } from 'lucide-react'

export default function ForgotPasswordPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0d1210] p-4 font-sans">
      <div className="mb-8 flex items-center gap-2">
         <div className="h-8 w-8 rounded-full bg-[#4ade80] flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-black"><path d="M22 10v6M2 10v6"/><path d="M20 10a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6Z"/><path d="M12 2v2"/><path d="M12 22v-2"/><path d="m17 7 3-3"/><path d="m4 7 3-3"/><path d="m7 17-3 3"/><path d="m17 17 3 3"/></svg>
         </div>
         <span className="text-xl font-bold text-white">PeerMarking</span>
      </div>

      <Card className="w-full max-w-md p-8 shadow-2xl shadow-[#4ade80]/10 border-[#1c2421]">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-semibold text-white">Forgot Password?</h1>
          <p className="text-sm text-gray-400">Enter your email to receive a reset link</p>
        </div>

        <form action={forgotPassword} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 h-5 w-5 text-gray-500" />
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email"
                required
                className="pl-10"
              />
            </div>
          </div>

          <Button type="submit" className="w-full bg-[#4ade80] text-black hover:bg-[#4ade80]/90 font-semibold text-base py-6 rounded-lg">
            Send Reset Link
          </Button>
        </form>

        <div className="mt-6 text-center">
            <Link href="/login" className="text-sm text-gray-400 hover:text-white transition-colors">
                Back to Login
            </Link>
        </div>
      </Card>

      <footer className="mt-8 text-xs text-gray-500">
        © 2024 PeerMarking. Empowering ACCA Students.
      </footer>
    </div>
  )
}

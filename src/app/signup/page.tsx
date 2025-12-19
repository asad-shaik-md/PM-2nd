'use client'

import Link from 'next/link'
import { signup } from '../auth/actions'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import { Mail, Lock, Eye, EyeOff, User, CheckCircle2 } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [role, setRole] = useState<'student' | 'marker'>('student')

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
          <h1 className="text-2xl font-semibold text-white">Create an Account</h1>
          <p className="text-sm text-gray-400">Join the community today</p>
        </div>

        <form action={signup} className="space-y-4">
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

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-2.5 h-5 w-5 text-gray-500" />
              <Input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                required
                className="pl-10 pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-gray-500 hover:text-gray-300"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <Label>I am a...</Label>
            <input type="hidden" name="role" value={role} />
            <div className="grid grid-cols-2 gap-4">
                <div
                    onClick={() => setRole('student')}
                    className={cn(
                        "cursor-pointer rounded-lg border p-4 transition-all flex flex-col items-center gap-2",
                        role === 'student'
                            ? "border-[#4ade80] bg-[#4ade80]/10 text-[#4ade80]"
                            : "border-[#2d3633] bg-[#1a211e] text-gray-400 hover:border-gray-600"
                    )}
                >
                    <User className="h-6 w-6" />
                    <span className="text-sm font-medium">Student</span>
                    {role === 'student' && <CheckCircle2 className="h-4 w-4 absolute top-2 right-2" />}
                </div>
                <div
                    onClick={() => setRole('marker')}
                    className={cn(
                        "cursor-pointer rounded-lg border p-4 transition-all flex flex-col items-center gap-2 relative",
                        role === 'marker'
                            ? "border-[#4ade80] bg-[#4ade80]/10 text-[#4ade80]"
                            : "border-[#2d3633] bg-[#1a211e] text-gray-400 hover:border-gray-600"
                    )}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-pen-tool"><path d="m12 19 7-7 3 3-7 7-3-3z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="m2 2 7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>
                    <span className="text-sm font-medium">Marker</span>
                    {role === 'marker' && <CheckCircle2 className="h-4 w-4 absolute top-2 right-2" />}
                </div>
            </div>
          </div>

          <Button type="submit" className="w-full bg-[#4ade80] text-black hover:bg-[#4ade80]/90 font-semibold text-base py-6 rounded-lg mt-6">
            Sign Up
          </Button>
        </form>

        <div className="mt-6 flex items-center justify-between text-sm text-gray-400">
             <span className="w-full border-t border-gray-800"></span>
             <span className="px-2 shrink-0">Already have an account?</span>
             <span className="w-full border-t border-gray-800"></span>
        </div>

        <div className="mt-4 text-center">
            <Link href="/login" className="text-white hover:text-[#4ade80] flex items-center justify-center gap-1 font-medium transition-colors">
                Sign in
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </Link>
        </div>
      </Card>

      <footer className="mt-8 text-xs text-gray-500">
        © 2024 PeerMarking. Empowering ACCA Students.
      </footer>
    </div>
  )
}

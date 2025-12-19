'use client'

import Link from 'next/link'
import { useActionState } from 'react'
import { login } from '../auth/actions'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import { Mail, Lock, Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)

  // Note: useActionState is React 19. If not available, use form action directly or regular submit.
  // Assuming React 19 as per trace.
  // const [state, formAction] = useActionState(login, null) // Types might be tricky without definition
  // Let's stick to simple form action for now to minimize complexity unless needed.

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0d1210] p-4 font-sans">
      <div className="mb-8 flex items-center gap-2">
         {/* Simple Logo Placeholder */}
         <div className="h-8 w-8 rounded-full bg-[#4ade80] flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-black"><path d="M22 10v6M2 10v6"/><path d="M20 10a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6Z"/><path d="M12 2v2"/><path d="M12 22v-2"/><path d="m17 7 3-3"/><path d="m4 7 3-3"/><path d="m7 17-3 3"/><path d="m17 17 3 3"/></svg>
         </div>
         <span className="text-xl font-bold text-white">PeerMarking</span>
      </div>

      <Card className="w-full max-w-md p-8 shadow-2xl shadow-[#4ade80]/10 border-[#1c2421]">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-semibold text-white">Welcome Back</h1>
          <p className="text-sm text-gray-400">Please sign in to your account</p>
        </div>

        <form action={login} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email or Username</Label>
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
                placeholder="••••••••"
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

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm text-gray-400">
              <input type="checkbox" className="rounded border-gray-600 bg-transparent text-[#4ade80] focus:ring-[#4ade80]" />
              Remember me
            </label>
            <Link href="/forgot-password" className="text-sm text-[#4ade80] hover:underline">
              Forgot password?
            </Link>
          </div>

          <Button type="submit" className="w-full bg-[#4ade80] text-black hover:bg-[#4ade80]/90 font-semibold text-base py-6 rounded-lg">
            Sign in
          </Button>
        </form>

        <div className="mt-6 flex items-center justify-between text-sm text-gray-400">
             <span className="w-full border-t border-gray-800"></span>
             <span className="px-2 shrink-0">Don&apos;t have an account?</span>
             <span className="w-full border-t border-gray-800"></span>
        </div>

        <div className="mt-4 text-center">
            <Link href="/signup" className="text-white hover:text-[#4ade80] flex items-center justify-center gap-1 font-medium transition-colors">
                Create an account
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

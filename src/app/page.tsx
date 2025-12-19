import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0d1210] font-sans text-white">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 md:px-12">
        <div className="flex items-center gap-2">
           <div className="h-8 w-8 rounded-full bg-[#4ade80] flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-black"><path d="M22 10v6M2 10v6"/><path d="M20 10a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6Z"/><path d="M12 2v2"/><path d="M12 22v-2"/><path d="m17 7 3-3"/><path d="m4 7 3-3"/><path d="m7 17-3 3"/><path d="m17 17 3 3"/></svg>
         </div>
          <span className="text-xl font-bold">PeerMarking</span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            <Link href="#" className="hover:text-white">How it works</Link>
            <Link href="#" className="hover:text-white">Pricing</Link>
            <Link href="#" className="hover:text-white">About</Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-medium hover:text-[#4ade80]">
            Log In
          </Link>
          <Link href="/signup">
            <Button className="rounded-full bg-[#4ade80] text-black hover:bg-[#4ade80]/90 font-semibold px-6">
              Sign Up
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto mt-16 px-6 md:mt-24 md:px-12 lg:flex lg:items-center lg:gap-16">
        <div className="lg:w-1/2">
          <div className="mb-6 inline-flex items-center rounded-full border border-[#2d3633] bg-[#1a211e] px-3 py-1 text-xs text-[#4ade80]">
            <span className="mr-2 h-2 w-2 rounded-full bg-[#4ade80]"></span>
            Trusted by 5,000+ ACCA Students
          </div>

          <h1 className="mb-6 text-5xl font-bold leading-tight md:text-6xl">
            Upload your <span className="text-[#4ade80]">ACCA</span> practice answer. <br />
            Get it marked by a senior.
          </h1>

          <p className="mb-8 text-lg text-gray-400">
            Stop guessing if you passed. Upload your Word or Excel files and get detailed feedback from qualified seniors within 24 hours. Aim for that P-Level pass with confidence.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Button className="h-12 rounded-full bg-[#4ade80] px-8 text-black hover:bg-[#4ade80]/90 font-semibold text-base">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>
              Submit Practice Answer
            </Button>
            <Button variant="secondary" className="h-12 rounded-full border-gray-700 bg-[#1c2421] px-8 hover:bg-gray-800 text-white font-semibold text-base">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              Become a Marker
            </Button>
          </div>

          <div className="mt-12 flex items-center gap-6 text-sm text-gray-500">
            <div className="flex items-center gap-2">
               <svg className="h-5 w-5 text-blue-500" viewBox="0 0 24 24" fill="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
               Supports .docx
            </div>
            <div className="flex items-center gap-2">
               <svg className="h-5 w-5 text-green-500" viewBox="0 0 24 24" fill="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
               Supports .xlsx
            </div>
          </div>
        </div>

        {/* Hero Image / Graphic Placeholder */}
        <div className="relative mt-12 hidden lg:block lg:mt-0 lg:w-1/2">
           <div className="relative rounded-2xl border border-[#2d3633] bg-[#1c2421] p-8">
               {/* Decorative grid */}
               <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#4ade80_1px,transparent_1px)] [background-size:16px_16px]"></div>

               {/* Card 1 */}
               <div className="relative mb-6 rounded-xl bg-[#0d1210] p-4 border border-[#2d3633] flex items-center gap-4">
                  <div className="h-10 w-10 rounded bg-blue-500/20 flex items-center justify-center text-blue-400">
                     <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>
                  </div>
                  <div className="flex-1">
                     <div className="text-sm font-medium text-white">PM_Mock_Exam_Sept.docx</div>
                     <div className="text-xs text-gray-500">Uploaded 2 hours ago</div>
                  </div>
                  <div className="rounded bg-yellow-500/20 px-2 py-0.5 text-xs font-medium text-yellow-500">Pending</div>
               </div>

               {/* Card 2 */}
               <div className="relative rounded-xl bg-[#0d1210] p-4 border border-[#4ade80]/30 shadow-lg shadow-[#4ade80]/5">
                   <div className="flex items-center justify-between mb-2">
                       <div className="flex items-center gap-2 text-[#4ade80]">
                           <div className="h-5 w-5 rounded-full bg-[#4ade80] flex items-center justify-center">
                              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                           </div>
                           <span className="text-sm font-semibold">Feedback Received</span>
                       </div>
                       <span className="text-xl font-bold text-[#4ade80]">68%</span>
                   </div>
                   <p className="text-xs text-gray-400 mb-2">&quot;Good application of the model in part B. Watch out for time management in section C.&quot;</p>
                   <div className="flex items-center gap-2 text-xs text-gray-500">
                       <div className="h-4 w-4 rounded-full bg-gray-700"></div>
                       Marked by Senior Reviewer
                   </div>
               </div>
           </div>
        </div>
      </main>
    </div>
  );
}

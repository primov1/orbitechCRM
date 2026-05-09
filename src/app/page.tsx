'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Basic landing page logic - redirecting to login to show connection
    router.push('/login');
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F9FAFB]">
      <div className="text-center">
        <Loader2 className="h-10 w-10 animate-spin text-[#2563EB] mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-[#111827]">Redirecting to ORBITECH...</h1>
      </div>
    </div>
  );
}

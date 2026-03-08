"use client"
import { useRouter } from "next/navigation";

export default function Page() {
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
     
    <main className="flex items-end justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-sm p-6 bg-white rounded-t-3xl shadow-lg">
        
        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome to PopX
        </h1>

        {/* Description */}
        <p className="mt-2 text-gray-500 text-sm">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>

        {/* Buttons */}
        <div className="mt-6 flex flex-col gap-3">
          <button onClick={()=>router.push('/createaccount')} className="w-full py-3 rounded-lg text-white font-semibold bg-gradient-to-r from-purple-600 to-indigo-600 active:scale-95 transition">
            Create Account
          </button>

          <button onClick={()=>router.push('/login')} className="w-full py-3 rounded-lg font-semibold text-gray-700 bg-purple-200 active:scale-95 transition">
            Already Registered? Login
          </button>
        </div>

      </div>
    </main>
  
    </div>
  );
}

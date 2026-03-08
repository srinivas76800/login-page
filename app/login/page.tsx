'use client'
import { useRouter } from "next/navigation";
export default function LoginPage() {
  const router = useRouter()
  const handleSubmit = (e:any) => {
    e.preventDefault()
    router.push('/profile')
  }
  return (
    <main className="min-h-screen bg-gray-100 flex justify-center">
      <div className="w-full max-w-sm p-6">

        {/* Heading */}
        <h1 className="text-3xl font-bold text-gray-900 leading-snug">
          Signin to your <br /> PopX account
        </h1>

        {/* Description */}
        <p className="text-gray-500 mt-3 text-sm">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>

        {/* Form */}
        <form className="mt-8 space-y-5 text-black" onSubmit={handleSubmit}>

          {/* Email */}
          <div className="relative">
            <label className="absolute -top-2 left-3 bg-gray-100 px-1 text-xs text-purple-600 font-medium">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter email address"
              className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm outline-none focus:border-purple-500"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <label className="absolute -top-2 left-3 bg-gray-100 px-1 text-xs text-purple-600 font-medium">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter password"
              className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm outline-none focus:border-purple-500"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-blue-300 text-white py-3 rounded-md font-semibold"
          >
            Login
          </button>

        </form>

      </div>
    </main>
  );
}
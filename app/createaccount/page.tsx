'use client'
import { useRouter } from "next/navigation";
export default function RegisterPage() {
    const router = useRouter()
    const handleSubmit = (e:any) => {
      e.preventDefault()
      router.push('/profile')
    }
  return (
    <main className="min-h-screen bg-gray-100 text-black flex justify-center">
      <div className="w-full max-w-sm p-6">

        {/* Title */}
        <h1 className="text-3xl font-bold text-gray-900 leading-snug">
          Create your <br /> PopX account
        </h1>

        {/* Form */}
        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>

          {/* Full Name */}
          <div className="relative">
            <label className="absolute -top-2 left-3 bg-gray-100 px-1 text-xs text-purple-600">
              Full Name<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Marry Doe"
              className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm outline-none focus:border-purple-500"
            />
          </div>

          {/* Phone Number */}
          <div className="relative">
            <label className="absolute -top-2 left-3 bg-gray-100 px-1 text-xs text-purple-600">
              Phone number<span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              placeholder="Marry Doe"
              className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm outline-none focus:border-purple-500"
            />
          </div>

          {/* Email */}
          <div className="relative">
            <label className="absolute -top-2 left-3 bg-gray-100 px-1 text-xs text-purple-600">
              Email address<span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              placeholder="Marry Doe"
              className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm outline-none focus:border-purple-500"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <label className="absolute -top-2 left-3 bg-gray-100 px-1 text-xs text-purple-600">
              Password<span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              placeholder="Marry Doe"
              className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm outline-none focus:border-purple-500"
            />
          </div>

          {/* Company */}
          <div className="relative">
            <label className="absolute -top-2 left-3 bg-gray-100 px-1 text-xs text-purple-600">
              Company name
            </label>
            <input
              type="text"
              placeholder="Marry Doe"
              className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm outline-none focus:border-purple-500"
            />
          </div>

          {/* Agency Question */}
          <div>
            <p className="text-sm text-gray-700 mb-2">
              Are you an Agency?<span className="text-red-500">*</span>
            </p>

            <div className="flex items-center gap-6">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="agency"
                  className="accent-purple-600"
                />
                Yes
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="agency"
                  className="accent-purple-600"
                />
                No
              </label>
            </div>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full mt-6 py-3 rounded-md text-white font-semibold bg-gradient-to-r from-purple-600 to-indigo-600 active:scale-95 transition"
          >
            Create Account
          </button>

        </form>

      </div>
    </main>
  );
}
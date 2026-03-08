import Image from "next/image";
import { Camera } from "lucide-react";

export default function ProfilePage() {
  return (
    <main className="min-h-screen bg-gray-100 flex justify-center">
      <div className="w-full max-w-sm bg-white">

        {/* Header */}
        <div className="p-4 border-b text-lg font-semibold text-gray-800">
          Account Settings
        </div>

        {/* Profile Section */}
        <div className="p-4 flex gap-4 items-center">
          
          <div className="relative">
            <Image
              src="/profile.jpg"
              alt="profile"
              width={70}
              height={70}
              className="rounded-full object-cover"
            />

            {/* Camera Icon */}
            <div className="absolute bottom-0 right-0 bg-purple-600 p-1.5 rounded-full text-white">
              <Camera size={14} />
            </div>
          </div>

          {/* User Info */}
          <div>
            <h2 className="font-semibold text-gray-900">Marry Doe</h2>
            <p className="text-sm text-gray-500">Marry@Gmail.Com</p>
          </div>

        </div>

        {/* Description */}
        <div className="px-4 text-sm text-gray-600 leading-relaxed">
          Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam 
          nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam 
          erat, sed diam
        </div>

        {/* Divider */}
        <div className="border-t border-dashed mt-6"></div>

      </div>
    </main>
  );
}
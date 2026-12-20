import { Bell, Building2, UserCircle } from "lucide-react";

export default function Header() {
  return (
    <header className="h-20 bg-white border-b border-gray-200 px-8 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="bg-blue-600 text-white p-2 rounded-lg">
          <Building2 size={23} />
        </div>

        <div>
          <h1 className="font-bold text-gray-900 text-lg">
            Sunrise Heights
          </h1>
          <p className="text-xs text-gray-500">Resident Portal</p>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button className="text-gray-500 hover:text-blue-600">
          <Bell size={21} />
        </button>

        <div className="flex items-center gap-2">
          <UserCircle size={32} className="text-gray-500" />
          <div>
            <p className="text-sm font-semibold text-gray-800">
              John Doe
            </p>
            <p className="text-xs text-gray-500">Resident</p>
          </div>
        </div>
      </div>
    </header>
  );
}
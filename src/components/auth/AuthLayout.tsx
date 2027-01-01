import type { ReactNode } from "react";
import { Building2 } from "lucide-react";

interface Props {
  title: string;
  children: ReactNode;
}

export default function AuthLayout({ title, children }: Props) {
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-6 py-10">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="bg-blue-600 text-white p-2 rounded-lg">
            <Building2 size={23} />
          </div>
          <p className="font-bold text-gray-900 text-lg">Sunrise Heights</p>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-7">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">{title}</h1>
          {children}
        </div>
      </div>
    </main>
  );
}

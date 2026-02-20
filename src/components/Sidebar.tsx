import Link from "next/link";

export default function Sidebar() {
    return (
        <aside className="w-64 bg-white shadow-sm border-r border-gray-200 flex flex-col hidden md:flex">
            <div className="p-6 flex items-center space-x-2">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-orange-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"
                    />
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z"
                    />
                </svg>
                <h1 className="text-xl font-semibold text-gray-800 tracking-wide">
                    My KMS
                </h1>
            </div>
            <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 mt-4">
                    หมวดหมู่หลัก
                </div>

                <Link
                    href="#"
                    className="block px-4 py-2 bg-orange-100 text-orange-700 rounded-lg font-medium shadow-sm"
                >
                    ✈️ หมวดการท่องเที่ยว
                </Link>

                <div className="mt-4">
                    <Link
                        href="#"
                        className="block px-4 py-2 text-gray-600 hover:bg-orange-50 hover:text-orange-700 rounded-lg transition-colors"
                    >
                        📚 หมวดวิชาการ
                    </Link>
                    <div className="pl-8 mt-1 space-y-1">
                        <Link
                            href="#"
                            className="block px-4 py-1.5 text-sm text-gray-500 hover:text-orange-700 hover:bg-orange-50 rounded-md"
                        >
                            - AI
                        </Link>
                        <Link
                            href="#"
                            className="block px-4 py-1.5 text-sm text-gray-500 hover:text-orange-700 hover:bg-orange-50 rounded-md"
                        >
                            - การแต่งภาพ
                        </Link>
                    </div>
                </div>

                <div className="mt-8 border-t border-gray-100 pt-4">
                    <Link
                        href="/api/auth/signin"
                        className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:bg-orange-50 hover:text-orange-700 rounded-lg transition-colors"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                        </svg>
                        <span>เข้าสู่ระบบ (Login)</span>
                    </Link>
                </div>
            </nav>
        </aside>
    );
}

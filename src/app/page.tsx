import Link from 'next/link';

export default function Home() {
    return (
        <>
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h2 className="text-2xl font-semibold text-gray-800">ทริปเชียงใหม่: ดอยอินทนนท์</h2>
                    <p className="text-sm text-gray-500 mt-1">หมวดการท่องเที่ยว • อัปเดตล่าสุด: 20 ก.พ. 2026</p>
                </div>
                <button className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-md shadow-sm transition-colors text-sm font-medium flex items-center justify-center w-full md:w-auto">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 mr-1"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                    </svg>
                    เพิ่มเนื้อหาใหม่
                </button>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                        <h3 className="text-lg font-medium text-gray-800 mb-3">รายละเอียดสถานที่</h3>
                        <p className="text-sm leading-relaxed text-gray-600">
                            ดอยอินทนนท์ ยอดเขาที่สูงที่สุดในประเทศไทย อากาศเย็นสบายตลอดปี เตรียมเสื้อกันหนาวไปด้วย
                            จุดชมวิวที่ห้ามพลาดคือ พระมหาธาตุเจดีย์นภเมทนีดล-นภพลภูมิสิริ...
                        </p>
                        <div className="mt-4 pt-4 border-t border-gray-100">
                            <h4 className="text-sm font-medium text-gray-700 mb-2">🔗 ลิงก์ที่เกี่ยวข้อง:</h4>
                            <ul className="text-sm space-y-1">
                                <li>
                                    <Link href="#" className="text-orange-500 hover:underline">
                                        รีวิวที่พักใกล้ดอยอินทนนท์ (Pantip)
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="text-orange-500 hover:underline">
                                        ตารางรถเหลืองขึ้นดอย
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                        <h3 className="text-lg font-medium text-gray-800 mb-4">รูปภาพ & คอมเมนต์</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="bg-gray-50 rounded-lg p-2 border border-gray-200">
                                <div className="h-40 bg-gray-200 rounded-md mb-2 flex items-center justify-center text-gray-500 shadow-inner">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-8 w-8 opacity-50"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <p className="text-xs text-gray-600 px-1">วิวตอน 6 โมงเช้า สวยมาก แสงกำลังดี ใช้เลนส์ Wide ถ่าย</p>
                            </div>
                            <div className="bg-gray-50 rounded-lg p-2 border border-gray-200">
                                <div className="h-40 bg-gray-200 rounded-md mb-2 flex items-center justify-center text-gray-500 shadow-inner">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-8 w-8 opacity-50"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <p className="text-xs text-gray-600 px-1">ร้านกาแฟโครงการหลวง รสชาติดี นั่งผิงไฟอุ่นๆ</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                        <h3 className="text-lg font-medium text-gray-800 mb-3">📍 พิกัด</h3>
                        <div className="w-full h-48 bg-gray-100 rounded-lg flex items-center justify-center text-gray-500 border border-gray-200 shadow-inner">
                            <span className="flex items-center">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-5 w-5 mr-1 opacity-70"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                Google Map Embed
                            </span>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                        <h3 className="text-lg font-medium text-gray-800 mb-3">📅 ปฏิทินการเดินทาง</h3>
                        <div className="space-y-3">
                            <div className="flex items-start gap-3">
                                <div className="bg-orange-100 text-orange-700 text-xs font-bold py-1.5 px-2.5 rounded-md mt-0.5">
                                    25 ก.พ.
                                </div>
                                <p className="text-sm text-gray-600 pt-0.5">ออกเดินทางจากกรุงเทพฯ ไฟลท์เช้า 08:00 น.</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="bg-orange-100 text-orange-700 text-xs font-bold py-1.5 px-2.5 rounded-md mt-0.5">
                                    26 ก.พ.
                                </div>
                                <p className="text-sm text-gray-600 pt-0.5">ขึ้นดอยอินทนนท์, แวะกิ่วแม่ปาน</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

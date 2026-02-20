import type { Metadata } from "next";
import { Sarabun } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

const sarabun = Sarabun({
    subsets: ["thai", "latin"],
    weight: ["300", "400", "500", "600"],
    display: "swap",
});

export const metadata: Metadata = {
    title: "Knowledge Management System",
    description: "Personal KMS for Travel and Academic",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="th">
            <body
                className={`${sarabun.className} bg-gray-50 text-gray-700 h-screen flex overflow-hidden`}
            >
                <Sidebar />
                <main className="flex-1 overflow-y-auto p-4 md:p-8">
                    {children}
                </main>
            </body>
        </html>
    );
}

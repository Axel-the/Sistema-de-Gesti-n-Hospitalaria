import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { SidebarNav } from "@/components/layout/sidebar-nav";
import { Header } from "@/components/layout/header";
import { RealTimeUpdates } from "@/components/ui/real-time-updates";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HospitalSys - Sistema de Gestión Hospitalaria Perú",
  description: "Sistema completo para gestión de pacientes, citas médicas, historiales clínicos y facturación en Perú",
  keywords: ["Hospital", "Gestión Hospitalaria", "Pacientes", "Citas Médicas", "Historiales Clínicos", "Facturación", "Perú", "Lima"],
  authors: [{ name: "HospitalSys Team Perú" }],
  openGraph: {
    title: "HospitalSys - Sistema de Gestión Hospitalaria Perú",
    description: "Sistema completo para gestión de pacientes, citas médicas, historiales clínicos y facturación en Perú",
    url: "https://hospitalsys.com.pe",
    siteName: "HospitalSys Perú",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "HospitalSys - Sistema de Gestión Hospitalaria Perú",
    description: "Sistema completo para gestión de pacientes, citas médicas, historiales clínicos y facturación en Perú",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50 text-gray-900`}
      >
        <div className="flex h-screen">
          <SidebarNav />
          <div className="flex-1 flex flex-col lg:ml-0">
            <Header />
            <main className="flex-1 overflow-y-auto lg:ml-64">
              <div className="p-6 lg:p-8">
                {children}
              </div>
            </main>
          </div>
        </div>
        <Toaster />
        <RealTimeUpdates />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Toaster } from "react-hot-toast";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/providers/AuthProvider";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MyCV - Tạo CV chuyên nghiệp miễn phí",
  description:
    "Nền tảng tạo CV trực tuyến dành cho sinh viên và freelancer. Tạo CV chuyên nghiệp, đẹp mắt chỉ trong vài phút.",
  keywords: ["CV", "Resume", "sinh viên", "freelancer", "tạo CV", "CV online"],
  authors: [{ name: "MyCV Team" }],
  openGraph: {
    title: "MyCV - Tạo CV chuyên nghiệp miễn phí",
    description: "Nền tảng tạo CV trực tuyến dành cho sinh viên và freelancer",
    type: "website",
    locale: "vi_VN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <AuthProvider>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: "#0F172A",
                color: "#fff",
                borderRadius: "8px",
              },
              success: {
                iconTheme: {
                  primary: "#38BDF8",
                  secondary: "#0F172A",
                },
              },
              error: {
                iconTheme: {
                  primary: "#EF4444",
                  secondary: "#fff",
                },
              },
            }}
          />
        </AuthProvider>
      </body>
    </html>
  );
}

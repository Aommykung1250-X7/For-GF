import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Mali, Prompt } from "next/font/google";
import "./globals.css";

const prompt = Prompt({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-prompt",
  display: "swap",
});

const mali = Mali({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mali",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ถึง พี่ตูน 🎀 | สมุดความทรงจำก่อนไปฝึกงาน",
  description:
    "เรื่องราวเล็กๆ และความทรงจำตั้งแต่วันที่ 13 กุมภา 69 ที่ตั้งใจทำไว้ให้พี่ตูนก่อนออกเดินทางไปฝึกงานต่างจังหวัด",
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🎀</text></svg>",
  },
};

export const viewport: Viewport = {
  themeColor: "#fff5f8",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="th"
      className={`${prompt.variable} ${mali.variable} ${cormorant.variable}`}
    >
      <body className="scrapbook-canvas min-h-screen antialiased selection:bg-pink-200 selection:text-[#4a2334]">
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Lora } from "next/font/google";
import { ResumeProvider } from "./resume-context";
import { TemplateProvider } from "./template-context";
import AppNav from "@/components/AppNav";
import "./globals.css";

const lora = Lora({ subsets: ["latin"], variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  title: "AI Resume Builder",
  description: "Build a resume that gets read.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={lora.variable}>
      <body className="min-h-screen antialiased">
        <ResumeProvider>
          <TemplateProvider>
            <AppNav />
            {children}
          </TemplateProvider>
        </ResumeProvider>
      </body>
    </html>
  );
}

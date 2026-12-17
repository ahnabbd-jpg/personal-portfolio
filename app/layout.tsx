import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Ahnab Tahmid — Portfolio", description: "Personal portfolio, selected projects, writing and contact." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }

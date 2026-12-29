import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "AutoScope LK | Vehicle Research", description: "Sri Lanka vehicle research and grade comparison, 2020–2027" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }

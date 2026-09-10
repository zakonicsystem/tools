import type { Metadata } from "next";
export const metadata: Metadata = { title: "BMI Calculator - Body Mass Index", description: "Calculate body mass index from height and weight.", keywords: ["BMI calculator", "body mass index", "healthy weight"] };
export default function Layout({ children }: { children: React.ReactNode }) { return children; }

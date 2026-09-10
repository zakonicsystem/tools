import Link from "next/link";
import { SITE_NAME } from "@/lib/site-config";
export default function NotFound() { return <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-6 text-center"><p className="text-sm font-bold text-indigo-600">404</p><h1 className="mt-2 text-3xl font-extrabold text-slate-900">Page not found</h1><p className="mt-3 text-sm text-slate-600">This page does not exist on {SITE_NAME}.</p><Link href="/" className="mt-6 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white">Back to home</Link></main>; }

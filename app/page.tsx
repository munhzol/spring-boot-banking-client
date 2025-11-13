import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Link href="/dashboard" className="mb-16">
          <Image
            src="/logo.png"
            alt="Bank App Logo"
            width={30}
            height={30}
            priority
          />
        </Link>
        <Link href="/login" className="mb-16">Login</Link>
        <Link href="/register" className="mb-16">Register</Link>

      </main>
    </div>
  );
}

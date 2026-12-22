'use client';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Terminal from "@/components/Terminal";
import { readPortfolioSession } from "@/lib/session";

export default function TerminalPage() {
  const router = useRouter();
  const [username, setUsername] = useState<string>("user");

  useEffect(() => {
    const session = readPortfolioSession();
    if (!session) {
      router.replace("/");
      return;
    }
    setUsername(session.name);
  }, [router]);

  if (!username) {
    setUsername("user")
  }

  return (
    <main className="min-h-screen w-screen border-amber-50 bg-black font-mono text-green-400 m-0">
      <Terminal user={username} />
    </main>
  );
}

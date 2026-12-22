'use client';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import TypeWriterComponent from "@/components/f1drive/TypeWriterComponent";
import { readPortfolioSession, savePortfolioSession } from "@/lib/session";

export default function PortfolioLanding() {
    const router = useRouter();
    const [sessionName, setSessionName] = useState<string | null>(null);
    const [sessionChecked, setSessionChecked] = useState(false);

    useEffect(() => {
        setSessionName(readPortfolioSession()?.name ?? null);
        setSessionChecked(true);
    }, []);

    function openTerminal(name = "") {
        const normalizedName = (name || sessionName || "").trim();
        if (!normalizedName) return;
        savePortfolioSession(normalizedName);
        router.push("/terminal");
    }

    if (!sessionChecked) return <main className="min-h-screen bg-black" />;

    return (
        <main className="min-h-screen w-screen bg-black font-mono text-green-400">
            {sessionName ? (
                <div className="flex h-screen flex-col items-center justify-center gap-8 text-xl font-extrabold">
                    <TypeWriterComponent onSubmit={openTerminal} buttonText="Press Enter to open Terminal">
                        Welcome back, {sessionName}.
                    </TypeWriterComponent>
                    {/* <button
                        type="button"
                        onClick={() => router.push("/terminal")}
                        className="cursor-pointer rounded-xs border-2 px-3 py-1"
                    >
                        Open terminal
                    </button> */}
                </div>
            ) : (
                <TypeWriterComponent onSubmit={openTerminal} buttonText="And press Enter to continue" input={true}>
                    Hello! Type in your name:
                </TypeWriterComponent>
            )}
        </main>
    );
}

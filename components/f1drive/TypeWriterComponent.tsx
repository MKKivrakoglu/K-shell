"use client";

import { ReactNode, useEffect, useRef, useState } from "react";
import TypeWriter from "typewriter-effect";
import { JetBrains_Mono } from "next/font/google";

type TypeWriterProps = {
    children: ReactNode,
    onSubmit: (username: string) => void,
    buttonText: string,
    input?: boolean
}

const jetBrainsMono = JetBrains_Mono({
    subsets: ["latin"],
    weight: ["400", "500", "700"],
});

export default function TypeWriterComponent({ children, onSubmit, buttonText, input = false }: TypeWriterProps) {
    const text = String(children)
    
    const [pause, setPause] = useState(false)
    const [username, setUsername] = useState("")

    const typeWriterRef = useRef<any>(null)

    useEffect(() => {
        if (pause) {
            typeWriterRef.current?.pause()
        } else {
            typeWriterRef.current?.start()
        }
    }, [pause])

    return (
        <form className={`${jetBrainsMono.className} flex flex-col items-center justify-center 
        text-green-400 h-screen w-screen gap-12 text-xl font-extrabold`}
        onSubmit={(e) => {
            e.preventDefault()
            onSubmit(username)
        }}>
            <div className="flex flex-col items-center justify-center w-screen gap-4">
                <TypeWriter
                    options={{
                        cursor: "",
                        delay: 50
                    }}
                    onInit={(typeWriter) => {
                        typeWriterRef.current = typeWriter
                        
                        typeWriter
                        .typeString(text)
                        .callFunction(() => {
                            setPause(true)
                        })
                        .deleteAll()
                        .start();
                    }}
                />
                {input && <input 
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value.replace(/[^a-zA-Z0-9_-]/g, ""))}
                    autoFocus
                    maxLength={16}
                    aria-label="Your name"
                    className="w-screen text-center text-xl font-bold bg-transparent border-none 
                    outline-none text-green-400 focus:outline-none focus:ring-0 focus:no-underline"
                    />}
            </div>
            <button
                type="submit"
                autoFocus={!input}
                className="rounded-xs p-4 cursor-pointer focus:outline-none focus:ring-0 focus:no-underline"
            >
                <TypeWriter
                    options={{
                        cursor: "_",
                        delay: 50,
                    }}
                    onInit={(typewriter) => {
                        typewriter
                        .typeString(buttonText)
                        .start();
                    }}
                    />
            </button>
        </form>
    );
}

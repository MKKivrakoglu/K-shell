'use client'

import { FormEvent, ReactNode, useLayoutEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation";
import TerminalUserText from "./terminal/TerminalUserText";
import CommandOutput from "./terminal/CommandOutput";
import WelcomeResponse from "@/components/terminal/WelcomeResponse";
import { executeTerminalCommand } from "@/lib/terminal/commands";
import { useTerminalHistory } from "@/hooks/terminal/useTerminalHistory";

import { JetBrains_Mono } from "next/font/google";
import { COLOR_PALETTE, FONT_WEIGHT } from "@/constants/terminal";

const jetBrainsMono = JetBrains_Mono({
    subsets: ["latin"],
    weight: ["400", "500", "700"],
});

export type TerminalProps = {
    user: string
}

export default function Terminal({ user }: TerminalProps) {
    const [command, setCommand] = useState("")
    const [focused, setFocused] = useState(true)
    const [commandCounter, setCommandCounter] = useState(0)
    const [responseHistory, setResponseHistory] = useState<ReactNode[]>([])
    const [showWelcome, toggleShowwelcome] = useState<boolean>(true)
    const [cursorPosition, setCursorPosition] = useState(0);
    const router = useRouter()
    const {
        visibleHistory: commandHistory,
        rememberCommand,
        rememberBlankCommand,
        clearVisibleHistory,
        resetNavigation,
        updateDraft,
        navigateHistory,
    } = useTerminalHistory(command, setCommand, setCursorPosition)

    const terminalEndRef = useRef<HTMLInputElement>(null);

    useLayoutEffect(() => {
        terminalEndRef.current?.scrollIntoView({
            block: "end"
        });
    }, [commandCounter]);

    function runCommand(event: FormEvent<HTMLElement>) {
        event.preventDefault()
        
        const input = command.trim()

        resetNavigation()

        setCommandCounter(prev => prev + 1)
        
        if (!input) {
            rememberBlankCommand();
            setResponseHistory(prev => [...prev, (<></>)]);
            setCommand("");
            
            return
        }
        

        const result = executeTerminalCommand(input)

        if (result.type === "clear") {
            clearTerminal(command)
            return
        }

        let displayResult: Exclude<typeof result, { type: "clear" } | { type: "navigate" } | { type: "external" }>
        if (result.type === "navigate") {
            router.push(result.path)
            displayResult = { type: "message", text: `Navigating to ${result.path}…` }
        } else if (result.type === "external") {
            window.open(result.url, "_blank", "noopener,noreferrer")
            displayResult = { type: "message", text: `Opening ${result.url} in a new tab…` }
        } else {
            displayResult = result
        }
        
        rememberCommand(command)
        
        console.log(displayResult)
        setResponseHistory(prev => [...prev, <CommandOutput key={`response_${prev.length}`} result={displayResult} />])

        setCommand("")
        setCursorPosition(0)
    }

    function clearTerminal(commandToRecord: string) {
        setCommand("")
        setCommandCounter(0)
        setResponseHistory([])
        clearVisibleHistory(commandToRecord)
        setCursorPosition(0)
        toggleShowwelcome(false)
    }

    return (
        <section 
            className={`h-screen w-full p-4 ${jetBrainsMono.className} text-md ${FONT_WEIGHT} m-0 p-0
                ${COLOR_PALETTE.background} ${COLOR_PALETTE.white} ax-h-[500px] overflow-y-auto tracking-[0.03em]`
            }
            onClick={() => terminalEndRef.current?.focus()}
            aria-label="Portfolio navigation terminal"
        >
            <div className="flex flex-col">
                {showWelcome && <WelcomeResponse/>}

                {Array.from( { length: commandCounter }, (_, i) => (
                    <div key={`history_outer_div_${i}`}>
                        <div key={`history_div_${i}`} className="flex flex-row gap-1">
                            <TerminalUserText index={i} user={user}/>

                            <p className="w-full bg-transparent outline-none caret-transparent">
                                {commandHistory[i]}
                            </p>
                        </div>
                        {responseHistory[i]}
                    </div>
                ))}
            </div>

            <form onSubmit={runCommand} className="flex items-center gap-1">
                <TerminalUserText user={user}/>
                
                <div className="relative flex-1">
                    <input 
                        ref={terminalEndRef}
                        id="terminal-command"
                        type="text"
                        value={command}
                        onChange={(e) => {
                            const nextCommand = e.target.value
                            setCommand(nextCommand)
                            updateDraft(nextCommand)
                            setCursorPosition(e.target.selectionStart ?? 0);
                        }}
                        onSelect={(e) => {
                            setCursorPosition(e.currentTarget.selectionStart ?? 0);
                        }}
                        onKeyDown={navigateHistory}
                        autoComplete="off"
                        autoFocus
                        onFocus={() => setFocused(true)}
                        onBlur={() => setFocused(false)}
                        className="w-full bg-transparent outline-none caret-transparent"
                    />

                    {focused && (
                        <span
                            aria-hidden="true"
                            className="absolute top-0 animate-pulse h-full pointer-events-none bg-[#D1D5DB]"
                            style={{
                                left: `calc(${cursorPosition}ch + ${cursorPosition * 0.028}em + 0.1em)`,
                                width: "0.5em",
                                height: "1.15em",
                                top: "0.1em"
                            }}
                            />
                        )}
                </div>

            </form>
            <div />    
        </section>
    )
}

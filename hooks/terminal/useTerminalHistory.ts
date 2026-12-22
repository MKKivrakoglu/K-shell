import { useState, type KeyboardEvent } from "react";

export function useTerminalHistory(
    command: string,
    setCommand: (value: string) => void,
    setCursorPosition: (value: number) => void,
) {
    const [visibleHistory, setVisibleHistory] = useState<string[]>([]);
    const [searchHistory, setSearchHistory] = useState<string[]>([]);
    const [historyIndex, setHistoryIndex] = useState<number | null>(null);
    const [draftCommand, setDraftCommand] = useState("");

    function rememberCommand(value: string) {
        setVisibleHistory((history) => [...history, value]);
        if (value.trim()) setSearchHistory((history) => [...history, value]);
    }

    function rememberBlankCommand() {
        setVisibleHistory((history) => [...history, ""]);
    }

    function clearVisibleHistory(clearCommand: string) {
        setVisibleHistory([]);
        if (clearCommand.trim()) setSearchHistory((history) => [...history, clearCommand]);
        resetNavigation();
    }

    function resetNavigation() {
        setHistoryIndex(null);
        setDraftCommand("");
    }

    function updateDraft(value: string) {
        if (historyIndex !== null) setHistoryIndex(null);
        setDraftCommand(value);
    }

    function setHistoryCommand(index: number) {
        const value = searchHistory[index];
        setHistoryIndex(index);
        setCommand(value);
        setCursorPosition(value.length);
    }

    function navigateHistory(event: KeyboardEvent<HTMLInputElement>) {
        if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
        if (searchHistory.length === 0) return;

        event.preventDefault();
        if (event.key === "ArrowUp") {
            if (historyIndex === null) {
                setDraftCommand(command);
                setHistoryCommand(searchHistory.length - 1);
            } else if (historyIndex > 0) {
                setHistoryCommand(historyIndex - 1);
            }
            return;
        }

        if (historyIndex === null) return;
        if (historyIndex < searchHistory.length - 1) {
            setHistoryCommand(historyIndex + 1);
        } else {
            setHistoryIndex(null);
            setCommand(draftCommand);
            setCursorPosition(draftCommand.length);
        }
    }

    return {
        visibleHistory,
        rememberCommand,
        rememberBlankCommand,
        clearVisibleHistory,
        resetNavigation,
        updateDraft,
        navigateHistory,
    };
}

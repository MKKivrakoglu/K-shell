import type { TerminalCommandResult } from "@/lib/terminal/commands";
import TerminalResponse from "./TerminalResponse";
import { COLOR_PALETTE } from "@/constants/terminal";

type OutputResult = Exclude<TerminalCommandResult, { type: "clear" } | { type: "navigate" }>;

export default function CommandOutput({ result }: { result: OutputResult }) {
    switch (result.type) {
        case "message":
            return <TerminalResponse>{result.text}</TerminalResponse>;
        case "list-dir":
            return (
                <TerminalResponse>
                    <div className="grid grid-cols-8 gap-x-8">
                        {result.routes.map(({ name }) => (
                            <span key={name} className={COLOR_PALETTE.violet}>
                                {name}/
                            </span>
                        ))}
                    </div>
                </TerminalResponse>
            );
        case "man":
            return (
                <TerminalResponse>
                    <div className="flex">
                        <span className="w-32 shrink-0">{result.route.name} ({result.route.path})</span>
                        <span className="w-96">{result.route.description}</span>
                        <br />
                    </div>
                </TerminalResponse>
            );
        case "help":
            return (
                <TerminalResponse>
                    <div className="flex flex-col">
                        <p className="">Available commands:</p>
                        <br />
                        {result.commands.map(({ name, description }) => (
                            <div key={name} className="flex">
                                <span className="w-32">{name}</span>
                                <span>{description}</span>
                            </div>
                        ))}
                    </div>
                </TerminalResponse>
            );
    }
}

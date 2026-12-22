import { ROUTES, type RouteName } from "@/constants/routes";

export const COMMAND = {
    LIST_DIR: "ls",
    CLEAR_TERMINAL: "clear",
    HELP: "help",
    MANUAL: "man",
    OPEN: "open"
} as const;

export const COMMAND_DESCRIPTION: Record<string, string> = {
    [COMMAND.LIST_DIR]: "List all available routes",
    [COMMAND.CLEAR_TERMINAL]: "Clear the terminal history",
    [COMMAND.HELP]: "Show all available commands",
    [COMMAND.MANUAL]: "Describe a route",
    [COMMAND.OPEN]: "Open a route, or open a website in a new tab with -w"
} as const;

type RouteInfo = { name: RouteName; path: string; description: string };

export type TerminalCommandResult =
    | { type: "message"; text: string }
    | { type: "list-dir"; routes: RouteInfo[] }
    | { type: "man"; route: RouteInfo }
    | { type: "help";  commands: { name: string; description: string }[] }
    | { type: "navigate"; path: string }
    | { type: "external"; url: string }
    | { type: "clear" };

const routeNames = Object.keys(ROUTES) as RouteName[];

function isRouteName(value: string): value is RouteName {
    return Object.prototype.hasOwnProperty.call(ROUTES, value);
}

function getRouteInfo(name: RouteName): RouteInfo {
    return { name, ...ROUTES[name] };
}

export function executeTerminalCommand(input: string): TerminalCommandResult {
    const [rawName, ...rawArgs] = input.trim().split(/\s+/);
    const name = rawName?.toLowerCase();
    const args = rawArgs.map((arg) => arg.toLowerCase());

    switch (name) {
        case COMMAND.LIST_DIR:
            return { type: "list-dir", routes: routeNames.map(getRouteInfo) };
        case COMMAND.CLEAR_TERMINAL:
            return { type: "clear" };
        case COMMAND.HELP:
            return {
                type: "help",
                commands: Object.entries(COMMAND_DESCRIPTION).map(([command, description]) => ({
                    name: command,
                    description,
                })),
            };
        case COMMAND.MANUAL: {
            const route = args[0];
            if (!route || args.length !== 1) {
                return { type: "message", text: "Usage: explain <route>" };
            }
            if (!isRouteName(route)) {
                return { type: "message", text: `Unknown route: ${route}` };
            }
            return { type: "man", route: getRouteInfo(route) };
        }
        case COMMAND.OPEN: {
            const route = args[0];
            if (route === "-w") {
                const destination = rawArgs.slice(1).join(" ").trim();
                if (!destination) {
                    return { type: "message", text: "Usage: open -w <website>" };
                }

                const url = /^https?:\/\//i.test(destination)
                    ? destination
                    : `https://${destination}`;
                try {
                    const parsedUrl = new URL(url);
                    if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
                        throw new Error("Unsupported protocol");
                    }
                    return { type: "external", url: parsedUrl.href };
                } catch {
                    return { type: "message", text: `Invalid website: ${destination}` };
                }
            }
            
            if (!route || args.length !== 1) {
                return { type: "message", text: "Usage: open <route>" };
            }
            if (!isRouteName(route)) {
                return { type: "message", text: `Unknown route: ${route}\n If you want to go in web\nType in 'open -w'` };
            }
            return { type: "navigate", path: ROUTES[route].path };
        }
        default:
            return { type: "message", text: `command not found: ${name}. Type 'help' for options.` };
    }
}

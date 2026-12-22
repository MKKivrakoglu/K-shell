export const ROUTES = {
    home: {
        path: "/",
        description: "The portfolio landing page with the interactive name prompt.",
    },
    terminal: {
        path: "/terminal",
        description: "A dedicated page for exploring the portfolio through terminal commands.",
    },
    f1drive: {
        path: "/f1drive",
        description: "A full-screen Formula 1 driving sequence controlled by scrolling.",
    },
} as const;

export type RouteName = keyof typeof ROUTES;

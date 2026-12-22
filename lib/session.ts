const SESSION_KEY = "portfolio-session";
const SESSION_LIFETIME_MS = 24 * 60 * 60 * 1000;

type PortfolioSession = {
    name: string;
    expiresAt: number;
};

export function readPortfolioSession(): PortfolioSession | null {
    const storedSession = window.sessionStorage.getItem(SESSION_KEY);
    if (!storedSession) return null;

    try {
        const session = JSON.parse(storedSession) as PortfolioSession;
        if (!session.name || session.expiresAt <= Date.now()) {
            window.sessionStorage.removeItem(SESSION_KEY);
            return null;
        }
        return session;
    } catch {
        window.sessionStorage.removeItem(SESSION_KEY);
        return null;
    }
}

export function savePortfolioSession(name: string): void {
    const normalizedName = name.trim();
    if (!normalizedName) return;

    window.sessionStorage.setItem(SESSION_KEY, JSON.stringify({
        name: normalizedName,
        expiresAt: Date.now() + SESSION_LIFETIME_MS,
    } satisfies PortfolioSession));
}

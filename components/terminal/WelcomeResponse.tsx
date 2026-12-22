
import TerminalResponse from "./TerminalResponse";

export default function WelcomeResponse() {
    const rows = [];

    for (let i = -12; i <= 21; ++i) {
        const pixels = [];

        for (let j = -75; j <= 75; ++j) {
            let a = j / 34;
            let b = i / 20;

            let d = 1 - a * a - b * b;
            let v = (0.99 * b - 0.14 * a) / 0.22;
            let r = ((0.99 * a + 0.14 * b) ** 2 + v * v) ** 0.5;

            let ring = (1.3 < r && r < 2.2) &&
                       (Math.abs(r - 1.8) > 0.05);

            let light = 0;
            let color = [0, 0, 0];

            if (ring && d < 0 && v > 0) {
                light = 0.7 + 0.25 * Math.sin(r * 11);

                // Saturn's golden rings
                color = [255, 190, 65];
            }
            else if (d >= 0) {
                light = 0.3 + 0.7 * Math.sqrt(d)
                        - a / 4 + Math.sin(v * 5) / 20;

                // Saturn's creamy golden surface
                color = [255, 225, 155];
            }

            let q = Math.min(Math.max(light, 0), 0.99);
            let y = Math.floor(q * 10);

            const char = " .:-=+*#%@"[y];

            const rgb = color.map(channel =>
                Math.floor(channel * q)
            );

            pixels.push(
                <span
                    key={j}
                    style={{
                        color: `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`
                    }}
                >
                    {char}
                </span>
            );
        }

        rows.push(
            <div key={i}>{pixels}</div>
        );
    }

    return (
        <TerminalResponse>
            <div className="flex flex-col gap-1">
                <pre className="font-mono text-xs leading-none whitespace-pre">
                    {rows}
                </pre>

                <p>Welcome to Kemal's Portfolio Terminal</p>
                <p>Interactive portfolio navigation</p>
                <br />

                <p>
                    Type <span className="font-bold">help</span> to see available commands.
                </p>
                <p>
                    Type <span className="font-bold">ls</span> to list available 
                    
                </p>
            </div>
        </TerminalResponse>
    );
}

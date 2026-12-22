import { COLOR_PALETTE, FONT_WEIGHT } from "@/constants/terminal";


export default function TerminalUserText({index, user}: {index?: number, user: string}) {
    if (!user)
        user = "user"
    
    return (
        <label 
            key={index ? `history_label_${index}` : null} 
            htmlFor={`terminal-command-${index}`} 
            className={`shrink-0 ${FONT_WEIGHT}`}
            >
            <span className={COLOR_PALETTE.green}>{String(user)}@portfolio</span>:
            <span className={COLOR_PALETTE.violet}>~</span>$
        </label>
    )
}

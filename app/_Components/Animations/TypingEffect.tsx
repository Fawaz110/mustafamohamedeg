"use client";
import { useEffect, useState } from "react";
type TypingEffectProps = {
    text: string;
    speed?: number;
    moreClasses: string;
};

export default function TypingEffect({ moreClasses, text, speed = 80 }: TypingEffectProps) {
    const [displayedText, setDisplayedText] = useState("");

    useEffect(() => {
        let index = 0;

        const interval = setInterval(() => {
            index++;

            setDisplayedText(text.slice(0, index));

            if (index >= text.length) {
                clearInterval(interval);
            }
        }, speed);

        return () => clearInterval(interval);
    }, [text, speed]);

    return (
        <span className={moreClasses}>
            {displayedText}
            <span className="typing-cursor">|</span>
        </span>
    );
}

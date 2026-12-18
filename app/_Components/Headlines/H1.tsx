
type Props = {
    title: string,
    main?: boolean,
    textSizeTWClass?: string,
    mbTW?: string
}

export default function H1({ title, textSizeTWClass, main = false, mbTW = "mb-6" }: Props) {
    const words = title.trim().split(/\s+/);
    const lastWord = words.pop();
    return (
        <h1 className={(textSizeTWClass == undefined ? (main ? "text-5xl lg:text-7xl" : "text-4xl lg:text-6xl") : textSizeTWClass) + " " + mbTW + " " + "font-jakarta font-bold text-foreground"}>
            {words.join(" ")}{" "}
            <span className="text-primary">{lastWord}</span>
        </h1>
    )
}

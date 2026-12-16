
type Props = {
    title: string,
    main?: boolean
}

export default function H1({ title, main = false }: Props) {
    const words = title.trim().split(/\s+/);
    const lastWord = words.pop();
    return (
        <h1 className={(main? "text-5xl lg:text-7xl": "text-4xl lg:text-6xl") + " " + "font-cairo font-bold text-foreground mb-6"}>
            {words.join(" ")}{" "}
            <span className="text-primary">{lastWord}</span>
        </h1>
    )
}

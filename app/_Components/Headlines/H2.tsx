
type Props = {
    title: string,
}

export default function H2({ title }: Props) {
    const words = title.trim().split(/\s+/);
    const lastWord = words.pop();
    return (
        <h2 className={"text-3xl font-cairo font-bold text-foreground mb-8"}>
            {words.join(" ")}{" "}
            <span className="text-primary">{lastWord}</span>
        </h2>
    )
}
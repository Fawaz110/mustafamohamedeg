
type Props = {
    title: string,
    textSizeTWClass?: string,
    mbTW?: string
}

export default function H2({ title, textSizeTWClass = "text-3xl", mbTW = "mb-8" }: Props) {
    const words = title.trim().split(/\s+/);
    const lastWord = words.pop();
    return (
        <h2 className={textSizeTWClass + " " + "font-jakarta font-bold text-foreground" + " " + mbTW}>
            {words.join(" ")}{" "}
            <span className="text-primary">{lastWord}</span>
        </h2>
    )
}
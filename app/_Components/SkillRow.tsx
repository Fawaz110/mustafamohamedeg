import ProfessionalismDottedLevel from "./ProfessionalismDottedLevel"

interface Props {
    title: string,
    levelOutOf5: number
}
export default function SkillRow({ title, levelOutOf5 }: Props) {
    return (
        <>
            <div className="flex items-center justify-between cursor-default p-3 rounded-md bg-muted hover:bg-surface-muted/50 duration-200 border border-border">
                <span className="text-foreground font-medium line-clamp-1">{title}</span>
                <ProfessionalismDottedLevel levelOutOf5={levelOutOf5 > 5 ? 5 : levelOutOf5} />
            </div>
        </>
    )
}

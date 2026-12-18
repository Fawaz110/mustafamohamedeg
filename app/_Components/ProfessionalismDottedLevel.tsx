
interface Props {
    levelOutOf5: number
}

export default function ProfessionalismDottedLevel({ levelOutOf5 }: Props) {
    return (
        <>
            <div className="flex gap-1 items-center justify-center">
                {[0, 1, 2, 3, 4].map(el => <span key={el} className={((el < (levelOutOf5 > 5 ? 5 : levelOutOf5)) ? "bg-primary" : "bg-surface-muted") + " " + "min-w-2 size-2 rounded-full"}></span>)}
            </div>
        </>
    )
}

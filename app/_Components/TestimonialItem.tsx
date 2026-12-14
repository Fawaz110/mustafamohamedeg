
export interface TestimonialProps {
    from: {
        name: string,
        image?: string,
        role: string
    },
    feedback: string
}

export default function TestimonialItem({ from, feedback }: TestimonialProps) {
    return (
        <>
            <div className="flex items-center gap-3 mb-5">
                {
                    from.image == undefined ?
                        <div className="min-2-12 size-12 rounded-full border border-primary/40 bg-primary flex items-center justify-center font-jakarta text-primary-foreground font-bold">
                            <span>{from.name.split(" ").map(str => str[0]).join("").toUpperCase()}</span>
                        </div>
                        :
                        <img src={from.image} className="min-2-12 size-12 aspect-square object-cover rounded-full border border-primary/40 bg-primary flex items-center justify-center font-jakarta text-primary-foreground font-bold" />
                }
                <div className="-space-y-1">
                    <h6 className="text-sm font-semibold text-foreground font-jakarta">{from.name}</h6>
                    <span className="text-xs">{from.role}</span>
                </div>
            </div>
            <div className="text-primary/40 mb-5">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-quote preview-icon h-10 w-10">
                    <path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
                    <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
                </svg>
            </div>
            <p className="italic text-pretty">{feedback}</p>

        </>
    )
}

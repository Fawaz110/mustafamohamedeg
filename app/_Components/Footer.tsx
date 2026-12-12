"use client";
export default function Footer() {
    return (
        <footer className="bg-console">
            <div className="inner px-5 py-10 lg:px-10 flex flex-col lg:flex-row items-center justify-between gap-y-3 gap-x-5 flex-wrap bg-background/80 backdrop-blur-md border-b border-border">
                <p className="flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-code-xml preview-icon w-6 h-6 group-hover:animate-pulse text-primary">
                        <path d="m18 16 4-4-4-4" />
                        <path d="m6 8-4 4 4 4" />
                        <path d="m14.5 4-5 16" />
                    </svg>
                    <span>Crafted with Next.js & Egyptian precision</span>
                </p>
                <p className="flex items-center gap-3">
                    <span>© {(new Date()).getFullYear()} Mustafa Mohamed</span>
                    <span className="min-w-1.5 size-1.5 rounded-full bg-p max-md:hidden"></span>
                    <span>Software engineer</span>
                    <span className="min-w-1.5 size-1.5 rounded-full bg-p max-md:hidden"></span>
                    <span>Egypt</span>
                </p>
            </div>
        </footer>
    )
}

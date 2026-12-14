"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";

const navLinks = [
    { svg: "", label: "Home", href: "/" },
    { svg: "", label: "About", href: "/about" },
    { svg: "", label: "Tech Stack", href: "/tech-stack" },
    { svg: "", label: "Projects", href: "/projects" },
    { svg: "", label: "Contact", href: "/contact" },
];

export default function Navbar() {
    const pathName = usePathname();
    const navingationLinksRef = useRef<HTMLDivElement>(null);
    const toggleNavigationLinks = () => {
        const element = navingationLinksRef.current;
        if (element?.classList.contains("max-lg:opacity-0")) 
            element.classList.remove("max-lg:opacity-0", "max-lg:-translate-x-full");
        else 
            element?.classList.add("max-lg:opacity-0", "max-lg:-translate-x-full");
    }

    return (
        <nav className="fixed top-0 left-0 right-0 px-5 lg:px-10 z-50 bg-background/80 backdrop-blur-md border-b border-border">
            <div className="inner h-16 flex justify-between items-center gap-5">
                <a href="/" className="group flex items-center gap-2 text-xl font-bold text-primary">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-code-xml preview-icon w-6 h-6 group-hover:animate-pulse">
                        <path d="m18 16 4-4-4-4" />
                        <path d="m6 8-4 4 4 4" />
                        <path d="m14.5 4-5 16" />
                    </svg>
                    <span>Mustafa</span>
                    <span className="text-foreground">Mohamed</span>
                </a>
                {/* max-lg:hidden */}
                <div ref={navingationLinksRef} className="max-lg:fixed max-lg:top-0 max-lg:left-0 max-lg:right-0 max-lg:opacity-0 max-lg:-translate-x-full max-lg:h-dvh max-lg:flex max-lg:duration-200">
                    <ul className="flex max-lg:flex-col lg:items-center gap-1 max-lg:bg-console max-lg:w-3/4 max-lg:p-5">
                        <li onClick={() => toggleNavigationLinks() }>
                            <Link
                                href="/"
                                className={"nav-link" + (pathName === "/" ? " active" : "")}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-terminal preview-icon w-4 h-4">
                                    <path d="M12 19h8" />
                                    <path d="m4 17 6-6-6-6" />
                                </svg>
                                <span>Home</span>
                            </Link>
                        </li>
                        <li onClick={() => toggleNavigationLinks() }>
                            <Link
                                href="/about"
                                className={"nav-link" + (pathName === "/about" ? " active" : "")}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-user preview-icon w-4 h-4">
                                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                                    <circle cx="12" cy="7" r="4" />
                                </svg>
                                <span>About</span>
                            </Link>
                        </li>
                        <li onClick={() => toggleNavigationLinks() }>
                            <Link
                                href="/projects"
                                className={"nav-link" + (pathName === "/projects" ? " active" : "")}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-briefcase-business preview-icon h-4 w-4">
                                    <path d="M12 12h.01" />
                                    <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                                    <path d="M22 13a18.15 18.15 0 0 1-20 0" />
                                    <rect width="20" height="14" x="2" y="6" rx="2" />
                                </svg>
                                <span>Projects</span>
                            </Link>
                        </li>
                        <li onClick={() => toggleNavigationLinks() }>
                            <Link
                                href="/tech-stack"
                                className={"nav-link" + (pathName === "/tech-stack" ? " active" : "")}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-layers preview-icon h-4 w-4">
                                    <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
                                    <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />
                                    <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />
                                </svg>
                                <span>Tech stack</span>
                            </Link>
                        </li>
                        <li onClick={() => toggleNavigationLinks() }>
                            <Link
                                href="/testimonials"
                                className={"nav-link" + (pathName === "/testimonials" ? " active" : "")}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-square preview-icon h-4 w-4">
                                    <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
                                </svg>
                                <span>Testimonials</span>
                            </Link>
                        </li>
                        <li onClick={() => toggleNavigationLinks() }>
                            <Link
                                href="/contact"
                                className={"nav-link" + (pathName === "/contact" ? " active" : "")}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail preview-icon h-4 w-4">
                                    <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                                    <rect x="2" y="4" width="20" height="16" rx="2" />
                                </svg>
                                <span>Contact</span>
                            </Link>
                        </li>
                    </ul>
                    <div onClick={() => toggleNavigationLinks() } className="layer max-lg:w-1/4 max-lg:bg-black/50 lg:hidden"></div>
                </div>
                <button onClick={() => toggleNavigationLinks()} className="cursor-pointer hover:text-foreground duration-200 lg:hidden">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-panel-left-open preview-icon w-6 h-6">
                        <rect width="18" height="18" x="3" y="3" rx="2" />
                        <path d="M9 3v18" />
                        <path d="m14 9 3 3-3 3" />
                    </svg>
                </button>
                <div className="hidden lg:flex items-center gap-2">
                    <span className="min-w-2 size-2 rounded-full bg-green animate-pulse"></span>
                    <span className="font-mono">online</span>
                </div>
            </div>
        </nav>
    )
}

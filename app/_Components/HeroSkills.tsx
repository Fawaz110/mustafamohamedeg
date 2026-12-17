"use client";
import { motion } from "motion/react";

export default function HeroSkills() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                duration: 0.8,
                delay: 1.8,
                ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-col items-center justify-center gap-3 font-mono mb-5">
            <span className="">$ cat primary_skills.json</span>
            <div className="flex items-center justify-center flex-wrap gap-2">
                <span className="bg-muted px-3 py-1 border border-transparent rounded-md duration-100 hover:border-primary hover:text-primary cursor-default">Angular</span>
                <span className="bg-muted px-3 py-1 border border-transparent rounded-md duration-100 hover:border-primary hover:text-primary cursor-default">.Net</span>
                <span className="bg-muted px-3 py-1 border border-transparent rounded-md duration-100 hover:border-primary hover:text-primary cursor-default">SQL Server</span>
                <span className="bg-muted px-3 py-1 border border-transparent rounded-md duration-100 hover:border-primary hover:text-primary cursor-default">Docker</span>
                <span className="bg-muted px-3 py-1 border border-transparent rounded-md duration-100 hover:border-primary hover:text-primary cursor-default">C#</span>
            </div>
        </motion.div>
    )
}

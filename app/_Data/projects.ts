
export interface ProjectSummary {
    cover: string,
    title: string,
    normalizedTitle: string,
    description: string,
    category: string,
    techStack: string[],
}

export interface projectDetail extends ProjectSummary {
    goal:string,
    challenges: string,
    solution: string,
    demo: string,
    impact: {
        scale: string,
        timeLine: string,
        performance: string
    }
}

export const projectsSummary: ProjectSummary[] = [

]

export const projectsDetails: projectDetail[] = [

]

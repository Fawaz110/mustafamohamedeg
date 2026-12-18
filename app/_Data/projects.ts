
export interface ProjectSummary {
    logo: string,
    cover: string,
    title: string,
    slug: string,
    description: string,
    category: string,
    techStack: string[],
}

export interface projectDetails extends ProjectSummary {
    goal: string,
    challenges: string,
    solution: string,
    demo: string,
    impact: {
        scale: string,
        timeLine: string,
        performance: string
    },
    feedback: {
        content: string,
        from: string
    },
    gallery: string[]
}

export const projects: projectDetails[] = [];

export const getProjectDetails = (slug: string) => projects.find(project => project.slug == slug);

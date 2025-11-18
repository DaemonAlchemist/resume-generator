import type { IResume } from "./resume";

// Validate a resume.  Return a validated resume or throw an error
export const validateResume = (data:string):IResume => {
    let resume:IResume;
    try {
        resume = JSON.parse(data);
    } catch (e) {
        throw new Error("Invalid JSON format");
    }

    if (typeof resume.bio !== "object" ||
        typeof resume.bio.name !== "string" ||
        typeof resume.bio.title !== "string" ||
        typeof resume.bio.email !== "string" ||
        typeof resume.bio.phone !== "string" ||
        typeof resume.bio.location !== "string" ||
        typeof resume.bio.summary !== "string") {
        throw new Error("Invalid bio format");
    }

    if (!Array.isArray(resume.jobs)) {
        throw new Error("Jobs should be an array");
    }
    resume.jobs.forEach((job, index) => {
        if (typeof job.title !== "string" ||
            typeof job.duties !== "string" ||
            typeof job.company !== "string" ||
            typeof job.location !== "string" ||
            typeof job.startDate !== "string" ||
            typeof job.endDate !== "string" ||
            typeof job.stillEmployed !== "boolean" ||
            !Array.isArray(job.projects)) {
            throw new Error(`Invalid job format at index ${index}`);
        }
        job.projects.forEach((project, pIndex) => {
            if (typeof project.name !== "string" ||
                typeof project.description !== "string" ||
                typeof project.responsibilites !== "string" ||
                typeof project.skills !== "string") {
                throw new Error(`Invalid project format at job index ${index}, project index ${pIndex}`);
            }
        });
    });

    if (!Array.isArray(resume.skills)) {
        throw new Error("Skills should be an array");
    }
    resume.skills.forEach((skill, index) => {
        if (typeof skill.name !== "string" ||
            !["Beginner", "Intermediate", "Expert"].includes(skill.level) ||
            typeof skill.years !== "number") {
            throw new Error(`Invalid skill format at index ${index}`);
        }
    });

    return resume;
}
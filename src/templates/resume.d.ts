export declare interface IResume {
	bio: IBio;
    jobs: IJob[];
	skills: ISkill[];
    education: IEducation[];
}

export declare interface IBio {
    name: string;
    title: string;
    email: string;
    phone: string;
    location: string;
    summary: string;
    links: ILink[];
}

export declare interface ILink {
    label: string;
    url: string;
}

export declare interface ISkill {
	name: string;
	level: "Beginner" | "Intermediate" | "Expert";
	years: number;
}

export declare interface IJob {
	title: string;
	duties: string;
	company: string;
	location: string;
	startDate: string;
	endDate: string;
	stillEmployed: boolean;
	projects: IProject[];
}

export declare interface IProject {
	name: string;
	description: string;
	responsibilites: string;
	skills: string;
}

export declare interface IEducation {
    institution: string;
    degree: string;
    fieldOfStudy: string;
    startDate: string;
    endDate: string;
    location: string;
}

export declare type ResumeTemplateProps = {
    resume: IResume;
};

export declare type ResumeTemplate = (props: ResumeTemplateProps) => JSX.Element;
import type { IResume } from "./templates/resume";

export const sampleResume:IResume = {
	bio: {
		name: "Jane Doe",
		title: "Senior Software Engineer",
		email: "jane.doe@example.com",
		phone: "+1 (555) 123-4567",
		location: "Seattle, WA, USA",
		summary: "Senior engineer with 8+ years building scalable, cloud-native web applications. Focused on performance, DX, and mentoring.",
        links: [
          { label: "LinkedIn", url: "https://www.linkedin.com/in/jane-doe" },
          { label: "GitHub", url: "https://github.com/janedoe" },
          { label: "Portfolio", url: "https://jane.dev" }
        ],
	},
	jobs: [
		{
			title: "Senior Software Engineer",
			duties: "Lead development of cloud-native web apps, mentor engineers, drive architecture decisions, and collaborate with cross-functional partners.",
			company: "Acme Corp",
			location: "Seattle, WA",
			startDate: "2022-03",
			endDate: "Present",
			stillEmployed: true,
			projects: [
				{
					name: "Real-time Analytics Dashboard",
					description: "Real-time analytics platform for enterprise customers.",
					responsibilites: "Defined system architecture, implemented data streaming with WebSockets, optimized rendering, and set up observability.",
					skills: "TypeScript, React, Node.js, WebSockets, AWS, CloudWatch"
				},
				{
					name: "CI/CD Pipeline Modernization",
					description: "Reduced deployment times and improved reliability across services.",
					responsibilites: "Migrated builds to GitHub Actions, introduced trunk-based development, and added automated canary releases.",
					skills: "GitHub Actions, Docker, Terraform, AWS ECS"
				}
			]
		},
		{
			title: "Software Engineer",
			duties: "Built features for a multi-tenant e-commerce platform and improved system reliability.",
			company: "Globex Inc.",
			location: "San Francisco, CA",
			startDate: "2019-07",
			endDate: "2022-02",
			stillEmployed: false,
			projects: [
				{
					name: "E-commerce Revamp",
					description: "Rebuilt storefront with modern stack to improve conversion.",
					responsibilites: "Implemented SSR, accessibility improvements, and edge caching.",
					skills: "Next.js, React, Node.js, Vercel, Lighthouse"
				},
				{
					name: "Data Migration",
					description: "Moved legacy data to a scalable relational store.",
					responsibilites: "Authored migration scripts, created rollbacks, and tuned queries.",
					skills: "PostgreSQL, Prisma, Node.js, SQL"
				}
			]
		}
	],
	skills: [
		{ name: "TypeScript", level: "Expert", years: 6 },
		{ name: "React", level: "Expert", years: 5 },
		{ name: "Node.js", level: "Intermediate", years: 5 },
		{ name: "AWS", level: "Intermediate", years: 4 },
		{ name: "PostgreSQL", level: "Intermediate", years: 4 }
	],
    education: [
		{
			institution: "University of Washington",
			degree: "B.S.",
			fieldOfStudy: "Computer Science",
			startDate: "2011-09",
			endDate: "2015-06",
			location: "Seattle, WA"
		}
	]
};


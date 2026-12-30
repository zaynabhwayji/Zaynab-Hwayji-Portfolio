export type ExperienceItem = {
    position: string;
    company: string;
    duration: string;
    description: string;
    responsibilities: string[];
    credentialId?: string;
};

export const experience: ExperienceItem[] = [
    {
        position: "Software Engineering Intern",
        company: "TechTalks Community",
        duration: "November 2026 – December 2026",
        description:
            "Participated in a team-based software engineering internship, contributing to the development of RouteBook, a van sales and inventory management system.",
        responsibilities: [
            "Contributed to backend service development using Python and Django.",
            "Implemented business logic for stock loading, cash sales, daily reconciliation, and sale corrections.",
            "Worked with PostgreSQL transactions, database constraints, and automated tests.",
            "Collaborated with team members using Git and GitHub.",
            "Participated in Scrum-based teamwork and task tracking using Jira.",
            "Used Notion to review and work with project requirements documented in the PRD and TDD.",
        ],
        credentialId: "TT-INT-2026-471",
    },
];

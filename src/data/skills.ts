export interface Skill {
	id: string;
	name: string;
	description: string;
	icon: string;
	category: "frontend" | "backend" | "database" | "tools" | "other";
	level: "beginner" | "intermediate" | "advanced" | "expert";
	experience: {
		years: number;
		months: number;
	};
	projects?: string[];
	certifications?: string[];
	color?: string;
}

export const skillsData: Skill[] = [
    {
        "id": "c",
        "name": "C",
        "description": "中等水平.",
        "icon": "logos:c",
        "category": "backend",
        "level": "intermediate",
        "experience": {
            "years": 3,
            "months": 2
        },
        "color": "#ab7b7b"
    },
    {
        "id": "mysql",
        "name": "MySQL",
        "description": "The world's most popular open-source relational database management system, widely used in web applications.",
        "icon": "logos:mysql-icon",
        "category": "database",
        "level": "beginner",
        "experience": {
            "years": 2,
            "months": 6
        },
        "projects": [
            "myself project"
        ],
        "color": "#4479A1"
    },
    {
        "id": "git",
        "name": "Git",
        "description": "A distributed version control system, an essential tool for code management and team collaboration.",
        "icon": "logos:git-icon",
        "category": "tools",
        "level": "beginner",
        "experience": {
            "years": 1,
            "months": 0
        },
        "color": "#F05032"
    },
    {
        "id": "vscode",
        "name": "VS Code",
        "description": "A lightweight but powerful code editor with a rich plugin ecosystem.",
        "icon": "logos:visual-studio-code",
        "category": "tools",
        "level": "intermediate",
        "experience": {
            "years": 3,
            "months": 6
        },
        "color": "#007ACC"
    },
    {
        "id": "pycharm",
        "name": "PyCharm",
        "description": "A professional Python IDE by JetBrains providing intelligent code analysis and debugging features.",
        "icon": "logos:pycharm",
        "category": "tools",
        "level": "advanced",
        "experience": {
            "years": 5,
            "months": 4
        },
        "projects": [
            "none"
        ],
        "color": "#21D789"
    }
];

// Get skill statistics
export const getSkillStats = () => {
	const total = skillsData.length;
	const byLevel = {
		beginner: skillsData.filter((s) => s.level === "beginner").length,
		intermediate: skillsData.filter((s) => s.level === "intermediate")
			.length,
		advanced: skillsData.filter((s) => s.level === "advanced").length,
		expert: skillsData.filter((s) => s.level === "expert").length,
	};
	const byCategory = {
		frontend: skillsData.filter((s) => s.category === "frontend").length,
		backend: skillsData.filter((s) => s.category === "backend").length,
		database: skillsData.filter((s) => s.category === "database").length,
		tools: skillsData.filter((s) => s.category === "tools").length,
		other: skillsData.filter((s) => s.category === "other").length,
	};

	return { total, byLevel, byCategory };
};

// Get skills by category
export const getSkillsByCategory = (category?: string) => {
	if (!category || category === "all") {
		return skillsData;
	}
	return skillsData.filter((s) => s.category === category);
};

// Get advanced skills
export const getAdvancedSkills = () => {
	return skillsData.filter(
		(s) => s.level === "advanced" || s.level === "expert",
	);
};

// Calculate total years of experience
export const getTotalExperience = () => {
	const totalMonths = skillsData.reduce((total, skill) => {
		return total + skill.experience.years * 12 + skill.experience.months;
	}, 0);
	return {
		years: Math.floor(totalMonths / 12),
		months: totalMonths % 12,
	};
};

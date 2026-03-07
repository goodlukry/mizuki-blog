// 本地番剧数据配置
export type AnimeItem = {
	title: string;
	status: "watching" | "completed" | "planned";
	rating: number;
	cover: string;
	description: string;
	episodes: string;
	year: string;
	genre: string[];
	studio: string;
	link: string;
	progress: number;
	totalEpisodes: number;
	startDate: string;
	endDate: string;
};

const localAnimeList: AnimeItem[] = [
	
	{
		title: "葬送的芙莉莲",
		status: "completed",
		rating: 9.0,
		cover: "/assets/anime/芙莉莲.png",
		description: "Muli, Muli!",
		episodes: "24 episodes",
		year: "2024",
		genre: ["Daily life", "Healing", "Magic"],
		studio: "",
		link: "",
		progress:12,
		totalEpisodes: 12,
		startDate: "2024-10",
		endDate: "2024-10",
	},
];

export default localAnimeList;

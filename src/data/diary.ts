export interface DiaryItem {
	id: number;
	content: string;
	date: string;
	images?: string[];
	location?: string;
	mood?: string;
	tags?: string[];
}

export const diaryData: DiaryItem[] = [];

export interface DiaryStats {
	total: number;
}

export function getDiaryList(): DiaryItem[] {
	return [...diaryData].sort(
		(a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
	);
}

export function getDiaryStats(): DiaryStats {
	return {
		total: diaryData.length,
	};
}

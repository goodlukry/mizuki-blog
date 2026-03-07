export interface Device {
	name: string;
	image: string;
	specs: string;
	description: string;
	link: string;
}

export type DeviceCategory = {
	[categoryName: string]: Device[];
} & {
	自定义?: Device[];
};

export const devicesData: DeviceCategory = {
    "手机": [
        {
            "name": "realme neo7",
            "image": "/images/device/_0realme neo7_proc.jpg",
            "specs": "12-512",
            "description": "好使",
            "link": ""
        }
    ]
};

import { GreenFileIcon } from "@/public/icons/GreenFile.icon";
import { OrangeFileIcon } from "@/public/icons/OrangeFile.icon";
import { RedFileIcon } from "@/public/icons/RedFile.icon";
import { YellowFolderIcon } from "@/public/icons/YellowFolder.ion";
import { Arr } from "./interface";

export const library: Arr[] = [
	{
		icon: <YellowFolderIcon />,
		title: "RSS",
		childrens: [
			{ icon: <RedFileIcon />, title: "RSS Defaults", childrens: [] },
		],
	},
	{
		icon: <YellowFolderIcon />,
		title: "Company",
		childrens: [
			{
				icon: <GreenFileIcon />,
				title: "Check Add Company",
				childrens: [],
			},
			{
				icon: <OrangeFileIcon />,
				title: "Documents ID",
				childrens: [],
			},
		],
	},
	{
		icon: <YellowFolderIcon />,
		title: "Resource Providers",
		childrens: [
			{
				icon: <YellowFolderIcon />,
				title: "PSE",
				childrens: [
					{
						icon: <OrangeFileIcon />,
						title: "Form 23C",
						childrens: [],
					},
					{
						icon: <GreenFileIcon />,
						title: "Form 17C",
						childrens: [],
					},
				],
			},
			{
				icon: <YellowFolderIcon />,
				title: "BSE",
				childrens: [
					{
						icon: <GreenFileIcon />,
						title: "Annexure 1",
						childrens: [],
					},
				],
			},
			{
				icon: <YellowFolderIcon />,
				title: "HKEX",
				childrens: [
					{
						icon: <RedFileIcon />,
						title: "library",
						childrens: [],
					},
				],
			},
		],
	},
];

export const otherList: Arr[] = [
	{
		icon: <YellowFolderIcon />,
		title: "Case 1",
		childrens: [
			{
				icon: <YellowFolderIcon />,
				title: "QuerySample",
				childrens: [
					{ icon: <RedFileIcon />, title: "Main script", childrens: [] },
				],
			},
			{
				icon: <YellowFolderIcon />,
				title: "Save doc test",
				childrens: [
					{ icon: <RedFileIcon />, title: "Main script", childrens: [] },
				],
			},
			{
				icon: <YellowFolderIcon />,
				title: "DB query1",
				childrens: [
					{ icon: <RedFileIcon />, title: "Main script", childrens: [] },
				],
			},
			{
				icon: <YellowFolderIcon />,
				title: "dad",
				childrens: [
					{ icon: <RedFileIcon />, title: "Main script", childrens: [] },
				],
			},
			{
				icon: <YellowFolderIcon />,
				title: "Многомерный массив",
				childrens: [
					{ icon: <RedFileIcon />, title: "Main script", childrens: [] },
				],
			},
			{
				icon: <YellowFolderIcon />,
				title: "case test",
				childrens: [
					{ icon: <RedFileIcon />, title: "Main script", childrens: [] },
				],
			},
		],
	},
];

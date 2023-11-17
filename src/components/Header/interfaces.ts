export interface PropsTwo {
	openSearch: boolean;
	setOpenBar: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface Filter {
	name: string;
	script: string;
}

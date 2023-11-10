"use client";

import PageSubHeader from "@/src/components/PageSubHeader/PageSubHeader";
import { useState } from "react";
import { SideBar } from "@/src/components/SideBar/SideBar";
import { ContentWrapper, WrapperBox } from "@/src/styles/muiStyledGlobal";
import { Header } from "@/src/components/Header/Header";

export default function Scripts(): JSX.Element {
	const [filter, setFilter] = useState<string>("Deals");
	return (
		<WrapperBox>
			<SideBar />
			<ContentWrapper>
				<Header openSearch={true} />
				<PageSubHeader
					pageName="Scripts"
					filter={filter}
					setFilter={setFilter}
				/>
			</ContentWrapper>
		</WrapperBox>
	);
}

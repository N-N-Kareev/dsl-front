"use client";

import { HeaderDashboard } from "@/src/components/HeaderDashboard/HeaderDashboard";
import PageSubHeader from "@/src/components/PageSubHeader/PageSubHeader";
import { useState } from "react";
import { SideBar } from "@/src/components/SideBar/SideBar";
import { ContentWrapper, WrapperBox } from "@/src/styles/muiStyledGlobal";

export default function Scripts(): JSX.Element {
	const [filter, setFilter] = useState<string>("Deals");
	return (
		<WrapperBox>
			<SideBar />
			<ContentWrapper>
				<HeaderDashboard openSearch={true} />
				<PageSubHeader
					pageName="Scripts"
					filter={filter}
					setFilter={setFilter}
				/>
			</ContentWrapper>
		</WrapperBox>
	);
}

"use client";

import { useEffect, useState } from "react";

import { Data } from "./interfaces";
import { dashboards } from "./constants";

import PageSubHeader from "@/src/components/PageSubHeader/PageSubHeader";
import { ContentWrapper, WrapperBox } from "@/src/styles/muiStyledGlobal";
import { DashboardsTable } from "@/src/components/DashboardsTable/DashboardsTable";
import { SideBar } from "@/src/components/SideBar/SideBar";
import { Header } from "@/src/components/Header/Header";
import { Pagination } from "@/src/components/Pagination/Pagination";
import { signIn, useSession } from "next-auth/react";

export default function ListOfDashboards(): JSX.Element {
	const [openBar, setOpenBar] = useState<boolean>(true);
	const [page, setPage] = useState(1);
	const [filter, setFilter] = useState<string>("Deals");
	const [dataPage, setDataPage] = useState<Data[] | null>(null);
	const [filteredData, setFilteredData] = useState<any[] | []>([]);

	const { data, status } = useSession();
	// useEffect(() => {
	// 	if (status === "authenticated" && data) {
	// 		signIn("keycloak", {
	// 			callbackUrl: `${process.env.NEXT_PUBLIC_BASE_URL}/application`,
	// 		});
	// 	}
	// }, [data]);

	useEffect(() => {
		setFilteredData(dashboards.filter((item) => item.group === filter));
	}, [filter]);

	useEffect(() => {
		setDataPage(
			page === 1
				? filteredData.slice(page - 1, page + 9)
				: filteredData.slice((page - 1) * 10, page + 9)
		);
	}, [filteredData]);

	const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
		setPage(value);
		setDataPage(
			value === 1
				? filteredData.slice(value - 1, value + 9)
				: filteredData.slice((value - 1) * 10, value * 10)
		);
	};

	return (
		<WrapperBox>
			<SideBar openBar={openBar} setOpenBar={setOpenBar} />
			<ContentWrapper>
				<Header
					openSearch={false}
					setOpenBar={setOpenBar}
					useDepartmentMenu={true}
				/>
				<PageSubHeader
					pageName="Dashboards"
					filter={filter}
					setFilter={setFilter}
				/>
				<DashboardsTable dataPage={dataPage} />
				<Pagination filteredData={filteredData} handleChange={handleChange} />
			</ContentWrapper>
		</WrapperBox>
	);
}

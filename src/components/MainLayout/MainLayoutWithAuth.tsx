"use client";

import { isProduction } from "@/src/helpers/isProduction";
import { getCompany } from "@/src/store/actions/getCompany";
import { getDepartments } from "@/src/store/actions/getDepartments";
import { getUser } from "@/src/store/actions/getUser";
import { getUserRole } from "@/src/store/actions/getUserRole";
import { State } from "@/src/store/initialState";
import { store } from "@/src/store/store";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { signIn, useSession } from "next-auth/react";
import { usePathname } from "next/navigation";
import { ReactNode, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Loading } from "../Loading/Loading";
import { MainLayout } from "./MainLayout";

interface MainLayoutWithAuthProps {
  children: ReactNode;
}

export async function keycloakSessionLogOut() {
  try {
    await fetch(`/api/auth/logout`, { method: "GET" });
  } catch (err) {
    console.error(err);
  }
}

export const MainLayoutWithAuth = ({ children }: MainLayoutWithAuthProps) => {
  const [isLoading, setIsLoading] = useState(true);

  const user = useSelector((state: State) => state.user);
  const company = useSelector((state: State) => state.company);
  const pathname = usePathname();

  const { data: session, status } = useSession();

  const slicedPathname = pathname
    ? isProduction()
      ? pathname.replace("/lowcode", "")
      : pathname
    : "";

  const NO_AUTH_PREFIX = "/dashboard_view";

  useEffect(() => {
    if (
      !slicedPathname.startsWith(NO_AUTH_PREFIX) &&
      (status === "unauthenticated" ||
        session?.user?.error === "RefreshAccessTokenError")
    ) {
      signIn("keycloak");
    } else if (slicedPathname.startsWith(NO_AUTH_PREFIX)) {
      setIsLoading(false);
    }
  }, [status, slicedPathname, session]);

  useEffect(() => {
    if (user?.roleId) {
      store.dispatch(getUserRole(user.roleId));
    }
  }, [user?.roleId]);

  useEffect(() => {
    if (status === "authenticated" && session) {
      sessionStorage.setItem("accessToken", session.user.access_token);
      setIsLoading(false);

      store.dispatch(getUser());
      store.dispatch(getCompany(false));

      if (company.id) {
        store.dispatch(getDepartments());
      }
    }
  }, [session?.expires, status, company.id]);

  if (status === "loading" || isLoading || !slicedPathname) {
    return <Loading />;
  }

  const NO_LAYOUT_PREFIXES = [
    "/dashboard_view",
    "/editor",
    "/viewing_dashboard_full",
  ];

  const NO_LAYOUT_EXACT = ["/", "/404", "/create_company"];

  const isMainLayoutNeeded = () => {
    if (
      NO_LAYOUT_EXACT.includes(slicedPathname) ||
      NO_LAYOUT_PREFIXES.some((prefix) => slicedPathname.startsWith(prefix)) ||
      slicedPathname.split("/")[1]?.includes("pure")
    ) {
      return false;
    }
    return true;
  };

  return isMainLayoutNeeded() ? (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <MainLayout pathname={slicedPathname}>{children}</MainLayout>
    </LocalizationProvider>
  ) : (
    <>{children}</>
  );
};

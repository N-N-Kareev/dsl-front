"use client";

import Keycloak from "keycloak-js";

export const keycloak = new Keycloak({
	realm: "wizquant",
	url: "https://app.wizquant.com/auth/",
	clientId: String(process.env.REACT_APP_KEYCLOAK_CLIENT),
});

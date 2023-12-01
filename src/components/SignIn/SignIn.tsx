"use client";

import { Box, Button, Link, TextField, Typography } from "@mui/material";

import { style } from "./style";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export const SignIn = (): JSX.Element => {
	// useEffect()
	// get CODE from URL query params
	// make POST request
	// https://app.wizquant.com/auth/realms/wizquant/protocol/openid-connect/token
	// {
	// 	code:
	// 	grant_type:
	// 	client_id:
	// 	redirect_uri:
	// }
	// await response and write response to localStorage
	const [codeInUrl, setCodeInUrl] = useState<string | null>(null);

	console.log(codeInUrl);

	useEffect(() => {
		const urlParams = new URLSearchParams(window.location.href);
		console.log(urlParams);
		const code = urlParams.get("code");
		setCodeInUrl(code);
	}, []);

	useEffect(() => {
		const fetchData = async () => {
			try {
				if (codeInUrl) {
					const response = await fetch(
						"https://app.wizquant.com/auth/realms/wizquant/protocol/openid-connect/token",
						{
							method: "POST",
							headers: {
								"Content-Type":
									"application/x-www-form-urlencoded;charset=UTF-8",
							},
							body: new URLSearchParams({
								code: codeInUrl,
								grant_type: "authorization_code",
								client_id: "wz-web-dev",
								redirect_uri: "http://localhost:8080/",
							}),
						}
					);
					if (response.ok) {
						const data = await response.json();
						console.log(data);

						localStorage.setItem("accessToken", data.access_token);
						window.location.href = "http://localhost:8080";
					} else {
						console.error("Failed to fetch data");
					}
				}
			} catch (error) {
				console.error("Error fetching data:", error);
			}
		};

		fetchData();
	}, [codeInUrl]);

	return (
		<Box sx={style.signIn}>
			<Typography variant="h1" sx={style.h1}>
				Sign in to your account
			</Typography>
			<Box sx={style.inputsWrapper}>
				<Box sx={style.inputContainer}>
					<Typography sx={style.lable}>E-mail</Typography>
					<TextField
						placeholder="Enter e-mail"
						fullWidth={true}
						InputProps={style.input}
					/>
				</Box>
				<Box sx={style.inputContainer}>
					<Typography sx={style.lable}>Password</Typography>
					<TextField
						placeholder="Enter password"
						fullWidth={true}
						InputProps={style.input}
					/>
				</Box>
			</Box>
			<Box sx={style.wrapperForgotPassword}>
				<Link href="/" sx={style.linkForgotPassword}>
					Forgot password?
				</Link>
			</Box>

			{/* // onCLick = open new tab with:
			// GET = https://app.wizquant.com/auth/realms/wizquant/protocol/openid-connect/auth?client_id=wz-web-dev&redirect_uri=http%3A%2F%2Flocalhost%3A8080%2F&response_mode=fragment&response_type=code&scope=openid */}

			<Button
				sx={style.button}
				variant="contained"
				disableTouchRipple={true}
				onClick={() => {
					window.location.href =
						"https://app.wizquant.com/auth/realms/wizquant/protocol/openid-connect/auth?client_id=wz-web-dev&redirect_uri=http%3A%2F%2Flocalhost%3A8080%2F&response_mode=fragment&response_type=code&scope=openid";
				}}
			>
				Sign in
			</Button>
		</Box>
	);
};

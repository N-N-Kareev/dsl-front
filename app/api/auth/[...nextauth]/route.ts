// import NextAuth from "next-auth";
// import KeycloacProvider from "next-auth/providers/keycloak";

// const authOptions = {
// 	providers: [
// 		KeycloacProvider({
// 			// clientId: `${process.env.DEMO_FRONTEND_CLIENT_ID}`,
// 			// clientSecret: `${process.env.DEMO_FRONTEND_CLIENT_SECRET}`,
// 			clientId: "id",
// 			clientSecret: "secret",
// 			issuer: "https://app.wizquant.com/realms/wizquant",
// 		}),
// 	],
// 	callbacks: {
// 		async jwt({ token, account }: { token: any; account: any }) {
// 			if (account) {
// 				token.accessToken = account.access_token;
// 			}
// 			return token;
// 		},
// 		async session({ session, token }: { session: any; token: any }) {
// 			session.access_token = token.access_token;
// 			return session;
// 		},
// 	},
// };

// const handler = NextAuth(authOptions);

// export { handler as GET, handler as POST };

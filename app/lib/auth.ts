import { AuthOptions } from 'next-auth';
import KeycloakProvider from 'next-auth/providers/keycloak';

import { JWT } from 'next-auth/jwt';
import { cookies } from 'next/headers';

async function refreshAccessToken(token: JWT) {
  const resp = await fetch(`${process.env.REFRESH_TOKEN_URL}`, {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: `${process.env.DEMO_FRONTEND_CLIENT_ID}`,
      client_secret: `${process.env.DEMO_FRONTEND_CLIENT_SECRET}`,
      grant_type: 'refresh_token',
      refresh_token: token.refresh_token as string
    }),
    method: 'POST'
  });
  console.log(resp)
  const refreshToken = await resp.json();
  if (!resp.ok) throw refreshToken;
  return {
    ...token,
    access_token: refreshToken.access_token,
    id_token: refreshToken.id_token,
    expires_at: Math.floor(Date.now() / 1000) + refreshToken.expires_in,
    refresh_token: refreshToken.refresh_token
  };
}

export const authOptions: AuthOptions = {secret:`${process.env.NEXTAUTH_SECRET}`,
  providers: [
    KeycloakProvider({
      clientId: `${process.env.DEMO_FRONTEND_CLIENT_ID}`,
      clientSecret: `${process.env.DEMO_FRONTEND_CLIENT_SECRET}`,
      issuer: process.env.AUTH_ISSUER
    })
  ],
  callbacks: {

    async jwt({ token, user, account, profile, isNewUser }) {
   
      const nowTimeStamp = Math.floor(Date.now() / 1000);
      if (account && typeof account.refresh_expires_in === 'number') {
        token.expires_at = account.expires_at;
        token.access_token = account.access_token;
        token.refresh_token = account.refresh_token;
        token.refresh_expires_in = nowTimeStamp + account.refresh_expires_in;
        return token;
      } else if (
        typeof token.expires_at === 'number' &&
        nowTimeStamp < token.expires_at
      ) {
        return token;
      } else {
        console.log('Token has expired. Will refresh...');
        try {
          const refreshedToken = await refreshAccessToken(token);
          console.log('Token is refreshed.');
          return refreshedToken;
        } catch (error) {
          console.error('Error refreshing access token', error);
          return { ...token, error: 'RefreshAccessTokenError' };
        }
      } 
    },
    async session({ session, token, user }) {

      if (
        session.user &&
        typeof token.access_token === 'string' &&
        typeof token.sub === 'string'
      ) {
        session.user.access_token = token.access_token;
        session.user.userId = token.sub;
      }

      if (
        typeof token.refresh_token === 'string' &&
        typeof token.refresh_expires_in === 'number'
      ) {
        // cookies().set('refresh_token', token.refresh_token);
        console.log(token)
      }

      return session;

    }
  }
};

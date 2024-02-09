
import  { AuthOptions } from "next-auth";
import KeycloakProvider from "next-auth/providers/keycloak";
import { cookies } from 'next/headers'


export const authOptions: AuthOptions = {
    providers: [
      KeycloakProvider({
        clientId: `${process.env.DEMO_FRONTEND_CLIENT_ID}`,
        clientSecret: `${process.env.DEMO_FRONTEND_CLIENT_SECRET}`,
        issuer: process.env.AUTH_ISSUER,
      })
    ],
    callbacks: {

        async jwt({ token, user, account, profile, isNewUser }) {
      
          if (account) {
            // account is only available the first time this callback is called on a new session (after the user signs in)
            // const a  = jwtDecode(account.access_token);
            console.log(account.access_token)
            token.expires_at = account.expires_at;
            token.access_token = account.access_token;
            token.refresh_token = account.refresh_token;
            return token;
          }
        return token
          },
         
          async session({ session, token ,user}) {
            if (token.access_token ) {
       
            session.access_token=token.access_token
            }

            if (token.refresh_token) {
              cookies().set('refreshToken', token.refresh_token)
            }
         
      
            return session
          },
    }
    }


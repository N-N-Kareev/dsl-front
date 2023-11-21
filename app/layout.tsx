import { ThemeProvider } from '@mui/material';
import './globals.css';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Montserrat"
        />
        <title>DSL</title>
      </head>
      <body>{children}</body>
    </html>
  );
}

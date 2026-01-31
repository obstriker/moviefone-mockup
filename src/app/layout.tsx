import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Moviefone - Find it. Watch it.",
  description: "Moviefone: Find showtimes, watch trailers, and discover the best movies to watch now and coming soon.",
  keywords: "movies, cinema, trailers, showtimes, now playing, coming soon, ratings, reviews, moviefone",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

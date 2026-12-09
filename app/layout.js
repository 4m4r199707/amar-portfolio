import "@fontsource/doto/400.css";
import "@fontsource/doto/700.css";
import "@fontsource/doto/900.css";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/space-mono/400.css";
import "@fontsource/space-mono/700.css";
import "./globals.css";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const metadata = {
  metadataBase: new URL("https://4m4r199707.github.io"),
  title: "Amar Kumara — Full-stack engineer & AI builder",
  description:
    "Senior Software Engineer and Platform Lead at Tredence. Full-stack (Node, React, PostgreSQL, Azure) building AI agents into enterprise platforms.",
  openGraph: {
    title: "Amar Kumara — Full-stack engineer & AI builder",
    description: "Platforms that survive production. Agents that make them smarter.",
    images: [`${base}/images/og.jpg`],
    type: "website",
  },
};

export const viewport = { themeColor: "#000000" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

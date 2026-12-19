import "./globals.css";

export const metadata = {
  title: {
    default: "Susil Chand — Full Stack Developer",
    template: "%s — Susil Chand",
  },
  description:
    "Portfolio of Susil Chand, a full stack developer in Myanmar building thoughtful, useful digital products — from the first sketch to the final detail.",
  keywords: [
    "Susil Chand",
    "Full Stack Developer",
    "Web Developer",
    "React",
    "Next.js",
    "Portfolio",
    "Myanmar",
  ],
  authors: [{ name: "Susil Chand" }],
  creator: "Susil Chand",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Susil Chand — Portfolio",
    title: "Susil Chand — Full Stack Developer",
    description:
      "Thoughtful code. Meaningful experiences. A portfolio of full stack work by Susil Chand.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Susil Chand — Full Stack Developer",
    description:
      "Thoughtful code. Meaningful experiences. A portfolio of full stack work by Susil Chand.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  themeColor: "#0a0b09",
  colorScheme: "dark",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');",
          }}
        />
        {children}
      </body>
    </html>
  );
}

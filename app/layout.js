import "./globals.css";

export const metadata = {
  title: {
    default: "Susil Chand — Frontend Developer",
    template: "%s — Susil Chand",
  },
  description:
    "Portfolio of Susil Chand, a frontend developer and aspiring full stack developer in Myanmar building responsive, user-friendly web applications.",
  keywords: [
    "Susil Chand",
    "Frontend Developer",
    "Web Developer",
    "React",
    "Frontend Development",
    "Portfolio",
    "Myanmar",
  ],
  authors: [{ name: "Susil Chand" }],
  creator: "Susil Chand",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Susil Chand — Portfolio",
    title: "Susil Chand — Frontend Developer",
    description:
      "Responsive interfaces, practical CMS work and a growing full stack journey by Susil Chand.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Susil Chand — Frontend Developer",
    description:
      "Responsive interfaces, practical CMS work and a growing full stack journey by Susil Chand.",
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

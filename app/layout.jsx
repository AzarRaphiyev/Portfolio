import "./globals.css";
import Script from "next/script";

export const metadata = {
  title: "Azer Rafiyev — Full-Stack Developer",
  description:
    "Portfolio of Azer Rafiyev, a Full-Stack Developer from Azerbaijan working with React, Next.js, Node.js and Nest.js.",
  icons: {
    icon: "https://i.postimg.cc/9fqYVvxh/logo.png",
  },
};

// Runs before paint to set the saved theme + language and avoid a flash of the wrong theme.
const initScript = `
(function () {
  try {
    var stored = localStorage.getItem('theme');
    var theme = stored || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
  try {
    var lang = localStorage.getItem('lang');
    if (lang) document.documentElement.setAttribute('lang', lang);
  } catch (e) {}
})();
`;

export default function RootLayout({ children }) {
  return (
    <html lang="az" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initScript }} />
      </head>
      <body>
        {children}
        <Script
          type="module"
          src="https://unpkg.com/ionicons@7.1.0/dist/ionicons/ionicons.esm.js"
          strategy="afterInteractive"
        />
        <Script
          noModule
          src="https://unpkg.com/ionicons@7.1.0/dist/ionicons/ionicons.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}

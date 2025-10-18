import "./globals.css";
import Nav from "./components/Nav";
import theme from "./theme.module.css";

export const metadata = {
  title: "Hobby Hub",
  description: "A simple Next.js app for a school activity",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className={theme.site}>
          {/* Header and navigation */}
          <header className={theme.siteHeader}>
            <div className={theme.headerInner}>
              <h2 className={theme.title}>Hobby Hub</h2>
              <nav className={theme.nav} aria-label="Main">
                <Nav />
              </nav>
            </div>
          </header>
          {/* Main content area */}
          <main className={theme.main}>
            <div className={theme.container}>{children}</div>
          </main>
          {/* Footer */}
          <footer className={theme.footer}>
            Mon, Catherine BSIT 3A | Activity 4
          </footer>
        </div>
      </body>
    </html>
  );
}

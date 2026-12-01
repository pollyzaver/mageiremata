import "./styles/styles.css";
import "./styles/chalkboard.css";
import "./styles/about.css";
import "./styles/menu.css";
import "./styles/book.css";
import "./styles/reviews.css";

export const metadata = {
  title: "ΜΑΓΕΙΡΕΜΑΤΑ — Σπιτικά φαγητά στην Πάτρα",
  description: "Μαγειρέματα — μεσημεριανά, ελληνική κουζίνα, σπιτικά φαγητά. Κορίνθου 289, Πάτρα. Στο μαγαζί, πακέτο και παράδοση.",
  icons: { icon: "/assets/fleur.svg" },
};
export const viewport = { themeColor: "#33422a" };

export default function RootLayout({ children }) {
  return (
    <html lang="el">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Commissioner:wght@400;500;600&family=Mansalva&family=Mynerve&family=Literata:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}

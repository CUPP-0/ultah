import "./globals.css";

export const metadata = {
  title: "A Little Something for You ✦",
  description: "A birthday story made with love.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
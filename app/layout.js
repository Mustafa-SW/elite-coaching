import "@fontsource-variable/outfit";
import "./globals.css";

export const metadata = {
  title: "Elite Coaching | Live Classes for Class 9 & 10",
  description: "Live, beginner-friendly batches for Class 9 and 10 students. Level up your future.",
  icons: { icon: "/images/logo.svg", apple: "/icons/icon-180.png" },
};

export const viewport = { themeColor: "#100A2B" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

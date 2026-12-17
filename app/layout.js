import "./globals.css";
import AppProviders from "@/components/AppProviders";

export const metadata = {
  title: "Frostfall — Make room for what matters",
  description: "A calm, seasonal workspace for your everyday tasks."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}

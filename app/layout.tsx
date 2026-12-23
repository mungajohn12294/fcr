import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Federal Crypto Reserve | FCR",
  description: "FCR is an independent community token on Solana exploring the digital-asset reserve conversation.",
  openGraph: { title: "Federal Crypto Reserve | FCR", description: "One reserve conversation. One community. Verify everything on-chain.", type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

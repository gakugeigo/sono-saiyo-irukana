import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "その採用いるかな？代行",
  description: "採用の前に、本当に必要か考えてみませんか。業務の工数可視化からAI代替検討、採用要否判断まで伴走します。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Заявка №853933 — Кабинет покупателя (учебный прототип)",
  description:
    "Учебный прототип кабинета покупателя: статус заявки, товарные позиции, оплата и счёт.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}

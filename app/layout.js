import "./globals.css";

export const metadata = {
  title: "BC88BET - TRUNG TÂM DỊCH VỤ CSKH",
  description: "Trung tâm dịch vụ khách hàng của BC88BET",
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}

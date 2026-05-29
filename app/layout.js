import "./globals.css";

export const metadata = {
  title: "QQ88 - Trung Tam Dich Vu Khach Hang",
  description: "Giao dien CSKH viet bang Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}

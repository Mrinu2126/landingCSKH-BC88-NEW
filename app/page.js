const FEATURE_LINKS = [
  {
    title: "Nạp - rút",
    icon: "https://qq88cskh01.pages.dev/assets/images/icon-center001.png",
    href: "https://qq88.io/nap-rut",
  },
  {
    title: "Khuyến mãi",
    icon: "https://qq88cskh01.pages.dev/assets/images/icon-center002.png",
    href: "https://qq88.io/khuyen-mai",
  },
  {
    title: "Tài khoản",
    icon: "https://qq88cskh01.pages.dev/assets/images/icon-center003.png",
    href: "https://qq88.io/tai-khoan",
  },
  {
    title: "Gửi hóa đơn",
    icon: "https://qq88cskh01.pages.dev/assets/images/deposit.png",
    href: "https://qq88.io/guihoadon",
  },
  {
    title: "Telegram",
    icon: "https://qq88cskh01.pages.dev/assets/images/icon-center004.png",
    href: "https://qq88.io/telecskh-24h",
  },
  {
    title: "Messenger",
    icon: "https://qq88cskh01.pages.dev/assets/images/icon-center005.png",
    href: "https://qq88.io/cskh-messa",
  },
  {
    title: "Khiếu nại",
    icon: "https://qq88cskh01.pages.dev/assets/images/icon-center006.png",
    href: "https://qq88.io/cskh-khieunai",
  },
  {
    title: "Đổi thông tin",
    icon: "https://qq88cskh01.pages.dev/assets/images/change-info.png",
    href: "https://qq88.io/doithongtin",
  },
];

const SUPPORT_LINKS = [
  { title: "Đại lý", icon: "https://qq88cskh01.pages.dev/assets/images/ft001.png", href: "https://qq88.io/daily" },
  { title: "Vật phẩm", icon: "https://qq88cskh01.pages.dev/assets/images/ft002.png", href: "https://qq88.io/vat-pham" },
  { title: "Thư góp ý", icon: "https://qq88cskh01.pages.dev/assets/images/ft003.png", href: "https://qq88.io/hom-thu" },
  { title: "Cẩm nang", icon: "https://qq88cskh01.pages.dev/assets/images/ft004.png", href: "https://qq88.io/huongdan" },
];

const CHANNEL_LINKS = [
  { title: "Kênh sự kiện", icon: "https://qq88cskh01.pages.dev/assets/images/ft005.png", href: "https://qq88.io/kenh-thong-tin" },
  { title: "Facebook", icon: "https://qq88cskh01.pages.dev/assets/images/ft006.png", href: "https://qq88.io/kenh-giai-tri-fb" },
  { title: "YouTube", icon: "https://qq88cskh01.pages.dev/assets/images/ft007.png", href: "https://qq88.io/kenh-giai-tri-youtube" },
  { title: "CLB VIP", icon: "https://qq88cskh01.pages.dev/assets/images/ft008.png", href: "https://qq88.io/clb-vip" },
];

function ProductPanel({ title, items }) {
  return (
    <section className="panel">
      <div className="panel-title">{title}</div>
      <div className="panel-items">
        {items.map((item) => (
          <a
            key={item.title}
            href={item.href}
            className="panel-item"
            target="_blank"
            rel="noreferrer"
          >
            <img src={item.icon} alt={item.title} />
            <span>{item.title}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <main className="cskh-page">
      <header className="header">
        <img
          src="https://anh.bc88bet.com/banner/logo.png"
          alt="QQ88"
          className="logo"
        />
      </header>

      <section className="main-card">
        <img
          src="https://qq88cskh01.pages.dev/assets/images/title-ttdv-2.png"
          alt="Trung tam dich vu khach hang"
          className="main-title"
        />

        <p className="contact-row">
          <span>Hotline: +84 921328888</span>
          <span>Email: admin@bc88bet.com</span>
        </p>

        <div className="hero-grid">
          <div className="feature-grid">
            {FEATURE_LINKS.map((item) => (
              <a
                key={item.title}
                href={item.href}
                className="feature-item"
                target="_blank"
                rel="noreferrer"
              >
                <img src={item.icon} alt={item.title} />
                <span>{item.title}</span>
              </a>
            ))}
          </div>

          <aside className="side-box">
            <img
              src="https://upload.bc88bet.com/image/bc88bet/1b1ed090-65ed-46d1-8c6b-4beb15fe000d.png"
              alt="Dai su QQ88"
              className="amba"
            />
          </aside>
        </div>

        <div className="panel-grid">
          <ProductPanel title="NỀN TẢNG HỖ TRỢ" items={SUPPORT_LINKS} />
          <ProductPanel title="KÊNH THÔNG TIN" items={CHANNEL_LINKS} />
        </div>
      </section>

      <section className="speed-section">
        <img
          src="https://qq88cskh01.pages.dev/assets/images/text-duong-chuyen-3.png"
          alt="Cac duong truyen toc do cao"
          className="speed-title"
        />
        <a className="speed-link" href="https://qq88.io/trangchu" target="_blank" rel="noreferrer">
          <img src="https://qq88cskh01.pages.dev/assets/images/linkpc.png" alt="Link PC va Mobile" />
        </a>
      </section>
    </main>
  );
}

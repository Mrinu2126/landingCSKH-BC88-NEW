const FEATURE_LINKS = [
  {
    title: "Nạp - rút",
    icon: "https://qq88cskh01.pages.dev/assets/images/icon-center001.png",
    href: "https://t.me/bc88cskh01",
  },
  {
    title: "Khuyến mãi",
    icon: "https://qq88cskh01.pages.dev/assets/images/icon-center002.png",
    href: "https://bc88z.com/lobby/promotion",
  },
  {
    title: "Tài khoản",
    icon: "https://qq88cskh01.pages.dev/assets/images/icon-center003.png",
    href: "https://m.me/bc88cskh01",
  },
  {
    title: "Gửi hóa đơn",
    icon: "https://qq88cskh01.pages.dev/assets/images/deposit.png",
    href: "https://t.me/bc88cskh01",
  },
  {
    title: "Telegram",
    icon: "https://qq88cskh01.pages.dev/assets/images/icon-center004.png",
    href: "https://t.me/bc88cskh01",
  },
  {
    title: "Messenger",
    icon: "https://qq88cskh01.pages.dev/assets/images/icon-center005.png",
    href: "https://t.me/bc88cskh01",
  },
  {
    title: "Khiếu nại",
    icon: "https://qq88cskh01.pages.dev/assets/images/icon-center006.png",
    href: "https://t.me/bc88cskh01",
  },
  {
    title: "Đổi thông tin",
    icon: "https://qq88cskh01.pages.dev/assets/images/change-info.png",
    href: "https://t.me/bc88cskh01",
  },
];

const SUPPORT_LINKS = [
  { title: "Đại lý", icon: "https://qq88cskh01.pages.dev/assets/images/ft001.png", href: "https://t.me/bc88cskh01" },
  { title: "Vật phẩm", icon: "https://qq88cskh01.pages.dev/assets/images/ft002.png", href: "https://t.me/bc88cskh01" },
  { title: "Thư góp ý", icon: "https://qq88cskh01.pages.dev/assets/images/ft003.png", href: "https://t.me/bc88cskh01" },
  { title: "Cẩm nang", icon: "https://qq88cskh01.pages.dev/assets/images/ft004.png", href: "https://t.me/bc88cskh01" },
];

const CHANNEL_LINKS = [
  { title: "Kênh sự kiện", icon: "https://qq88cskh01.pages.dev/assets/images/ft005.png", href: "https://t.me/bc88cskh01" },
  { title: "Facebook", icon: "https://qq88cskh01.pages.dev/assets/images/ft006.png", href: "https://t.me/bc88cskh01" },
  { title: "YouTube", icon: "https://qq88cskh01.pages.dev/assets/images/ft007.png", href: "https://t.me/bc88cskh01" },
  { title: "CLB VIP", icon: "https://qq88cskh01.pages.dev/assets/images/ft008.png", href: "https://t.me/bc88cskh01" },
];

const ACCESS_LINKS = [
  { title: "LINK TRUY CẬP 1", href: "https://bc88bet.com/" },
  { title: "LINK TRUY CẬP 2", href: "https://bc88bet.com/" },
  { title: "LINK TRUY CẬP 3", href: "https://bc88bet.com/" },
  { title: "LINK TRUY CẬP 4", href: "https://bc88bet.com/" },
];

const ACCESS_LINKS_MOBILE = [
  { title: "LINK 1", href: "https://bc88bet.com/" },
  { title: "LINK 2", href: "https://bc88bet.com/" },
  { title: "LINK 3", href: "https://bc88bet.com/" },
  { title: "LINK 4", href: "https://bc88bet.com/" },
  { title: "LINK 5", href: "https://bc88bet.com/" },
  { title: "LINK 6", href: "https://bc88bet.com/" },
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
          src="https://upload.bc88bet.com/image/bc88bet/2df450ec-7614-4c89-ae3c-e932f6823991.png"
          alt="BC88BET"
          className="logo"
        />
      </header>

      <section className="main-card">
        <img
          src="https://qq88cskh01.pages.dev/assets/images/title-ttdv-2.png"
          alt="Trung tam dich vu khach hang"
          className="main-title"
        />

        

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
              alt="Dai su BC88BET"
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
          alt="banner"
          className="speed-title" 
        />
        <div className="speed-links-five">
          <a className="speed-pill" href="https://bc88z.com/" target="_blank" rel="noreferrer">
            <span className="speed-pill-text">{ACCESS_LINKS[0].title}</span>
            <span className="speed-pill-icon">✈</span>
          </a>
          <a className="speed-pill" href="https://bc88az.com/" target="_blank" rel="noreferrer">
            <span className="speed-pill-text">{ACCESS_LINKS[1].title}</span>
            <span className="speed-pill-icon">✈</span>
          </a>
          <a className="speed-home" href="https://bc88bet.com/" target="_blank" rel="noreferrer" aria-label="Trang chủ">
            <span className="speed-home-icon">⌂</span>
          </a>
          <a className="speed-pill" href="https://bc88hot.com/" target="_blank" rel="noreferrer">
            <span className="speed-pill-text">{ACCESS_LINKS[2].title}</span>
            <span className="speed-pill-icon">✈</span>
          </a>
          <a className="speed-pill" href="https://bc88fun.com/" target="_blank" rel="noreferrer">
            <span className="speed-pill-text">{ACCESS_LINKS[3].title}</span>
            <span className="speed-pill-icon">✈</span>
          </a>
        </div>
        <div className="speed-links-mobile-six">
          {ACCESS_LINKS_MOBILE.map((item) => (
            <a
              key={item.title}
              className="speed-mobile-pill"
              href={item.href}
              target="_blank"
              rel="noreferrer"
            >
              {item.title}
            </a>
          ))}
        </div>
        <div className="mobile-ambassador">
          <img
            src="https://upload.bc88bet.com/image/bc88bet/1b1ed090-65ed-46d1-8c6b-4beb15fe000d.png"
            alt="Dai su BC88BET"
          />
        </div>
      </section>
    </main>
  );
}

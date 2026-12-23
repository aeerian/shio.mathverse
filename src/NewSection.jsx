
import "./NewsSection.css";

const newsData = [
  {
    id: 1,
    category: "ANNOUNCEMENT",
    date: "23 Desember 2026",
    title: "Mengenal Lebih Dekat Shio Mathverse",
    description:
      "Sebuah ruang eksplorasi matematika yang menggabungkan pengetahuan, kreativitas, dan petualangan.",
    link: "#",
    label: "01",
  },
  {
    id: 2,
    category: "LEARNING MATERIALS",
    date: "20 Desember 2026",
    title: "Catatan Matematika: Belajar Kalkulus Bersama Shio Math",
    description:
      "Menjelajahi konsep kalkulus melalui catatan pembelajaran yang disusun secara sistematis.",
    link: "#",
    label: "02",
  },
  {
    id: 3,
    category: "DATA & RESEARCH",
    date: "15 Desember 2026",
    title: "Matematika di Balik Sistem Pity dalam Video Game",
    description:
      "Menggunakan pendekatan probabilitas untuk memahami mekanisme peluang dalam permainan.",
    link: "#",
    label: "03",
  },
];

function NewsSection() {
  return (
    <section className="news-section" id="news">
      <div className="news-header">
        <div>
          <span className="news-eyebrow">SHIO MATH JOURNAL</span>
          <h2>News & Updates</h2>
          <p>
            Kabar terbaru, materi pembelajaran, dan berbagai
            eksplorasi dari dunia Shio Math.
          </p>
        </div>

        <span className="news-index">LATEST STORIES / 2026</span>
      </div>

      <div className="news-grid">
        {newsData.map((news) => (
          <article className="news-card" key={news.id}>
            <div className="news-card-top">
              <span className="news-number">{news.label}</span>
              <span className="news-category">{news.category}</span>
            </div>

            <div className="news-card-content">
              <span className="news-date">{news.date}</span>

              <h3>{news.title}</h3>

              <p>{news.description}</p>
            </div>

            <a
              className="news-link"
              href={news.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              READ ARTICLE
              <span aria-hidden="true">↗</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default NewsSection;

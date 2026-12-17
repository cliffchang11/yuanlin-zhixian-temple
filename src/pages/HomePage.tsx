import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { TempleVisual } from '../components/TempleVisual';
import { TEMPLE_INFO } from '../data/templeInfo';
import { getSortedNews } from '../data/news';

export function HomePage() {
  const featuredNews = getSortedNews().slice(0, 3);

  return (
    <>
      {/* 主視覺 Hero：玄武星宿・當代東方美學 */}
      <section className="page-hero" style={{ padding: '72px 0' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: 36,
              alignItems: 'center',
            }}
          >
            <div>
              <span
                className="seal-badge"
                style={{
                  borderColor: '#D9B36C',
                  color: '#D9B36C',
                  marginBottom: 16,
                }}
              >
                彰化員林・明安堂一脈
              </span>
              <h1 style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.2rem)', marginBottom: 16 }}>
                {TEMPLE_INFO.name}
              </h1>
              <p
                style={{
                  fontSize: '1.05rem',
                  color: 'rgba(246, 243, 236, 0.88)',
                  marginBottom: 28,
                }}
              >
                肇基於早期大饒里「明安堂」扶鸞濟世傳統，民國六十四年入火安座定名至賢宮。
                一樓主祀北極玄天上帝鎮宅護民，二樓天母聖殿恭祀無極瑤池金母大天尊慈悲渡眾。
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <Link to="/history" className="btn btn-gold">
                  認識宮廟沿革 <ArrowRight size={17} />
                </Link>
                <Link to="/visit" className="btn btn-outline-light">
                  參拜與交通指引
                </Link>
              </div>
            </div>

            <div
              style={{
                borderRadius: 16,
                overflow: 'hidden',
                border: '1px solid rgba(217, 179, 108, 0.4)',
                boxShadow: '0 20px 48px rgba(0, 0, 0, 0.35)',
              }}
            >
              <TempleVisual
                imageSrc="/images/temple-hero.jpg"
                alt="員林至賢宮外觀廟貌"
                motif="temple"
                tone="dark"
                height={300}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 雙殿主祀特色 */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">雙殿奉祀</span>
            <h2 className="section-title">北極玄天鎮守・瑤池慈光普照</h2>
            <p className="section-desc">
              至賢宮一、二樓分設莊嚴聖殿，兼具道教北方玄武的沉穩威儀與母娘信仰的溫潤慈悲。
            </p>
          </div>

          <div className="grid-2">
            <article
              className="card"
              style={{
                background: 'linear-gradient(145deg, #4A2511 0%, #35190B 100%)',
                color: '#FFF9EE',
                borderColor: '#C6923A',
                boxShadow:
                  'inset 0 0 0 5px #4A2511, inset 0 0 0 6px rgba(232, 196, 118, 0.35), 0 8px 24px rgba(74, 37, 17, 0.16)',
                padding: 32,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 20,
              }}
            >
              <div>
                <span
                  className="seal-badge"
                  style={{
                    borderColor: '#E8C476',
                    color: '#E8C476',
                    backgroundColor: 'rgba(139, 35, 26, 0.55)',
                    marginBottom: 12,
                  }}
                >
                  一樓正殿主祀
                </span>
                <h3 style={{ color: '#FFF9EE', fontSize: '1.5rem', marginBottom: 10 }}>
                  北極玄天上帝
                </h3>
                <p style={{ color: 'rgba(255, 249, 238, 0.88)', margin: 0 }}>
                  本宮開基首要主神，又稱上帝爺公。承襲明安堂扶鸞濟世精神，主司鎮宅護民、消災解厄，每年農曆三月初三舉行萬壽祝壽大典。
                </p>
              </div>
              <div>
                <Link to="/deities" className="btn btn-outline-light">
                  探索一樓神尊介紹 <ArrowRight size={16} />
                </Link>
              </div>
            </article>

            <article
              className="tianmu-hall"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 20,
              }}
            >
              <div>
                <span className="seal-badge" style={{ marginBottom: 12 }}>
                  二樓天母聖殿主祀
                </span>
                <h3 style={{ fontSize: '1.5rem', marginBottom: 10 }}>
                  無極瑤池金母大天尊
                </h3>
                <p style={{ color: 'var(--ink-text)', margin: 0 }}>
                  民國七十二年農曆六月十二日入火安座，殿宇清幽祥和，護佑信眾闔家平安與修行智慧，並常與全台友宮母娘聖殿參香交流。
                </p>
              </div>
              <div>
                <Link to="/deities" className="btn btn-primary">
                  探索天母聖殿介紹 <ArrowRight size={16} />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 最新消息精選 */}
      <section className="section" style={{ backgroundColor: 'var(--bg-paper-alt)' }}>
        <div className="container">
          <div
            className="section-header"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: 16,
            }}
          >
            <div>
              <span className="section-eyebrow">宮廟動態</span>
              <h2 className="section-title" style={{ marginBottom: 0 }}>
                最新消息與慶典紀實
              </h2>
            </div>
            <Link to="/news" className="btn btn-outline">
              查看全部消息 <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid-3">
            {featuredNews.map((article) => (
              <article
                key={article.slug}
                className="card"
                style={{ display: 'flex', flexDirection: 'column' }}
              >
                <TempleVisual
                  imageSrc={article.imageSrc}
                  alt={article.title}
                  motif="news"
                  height={160}
                />
                <div
                  style={{
                    padding: 22,
                    display: 'flex',
                    flexDirection: 'column',
                    flex: 1,
                    gap: 10,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                    }}
                  >
                    <span className="seal-badge">{article.category}</span>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        fontSize: '0.82rem',
                        color: 'var(--ink-muted)',
                      }}
                    >
                      <Calendar size={14} /> {article.date}
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1.12rem', margin: 0 }}>{article.title}</h3>
                  <p style={{ fontSize: '0.92rem', color: 'var(--ink-muted)', margin: 0, flex: 1 }}>
                    {article.summary}
                  </p>
                  <Link
                    to={`/news/${article.slug}`}
                    style={{
                      color: 'var(--gold-bronze)',
                      fontWeight: 500,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      marginTop: 4,
                    }}
                  >
                    閱讀全文 <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 快速參拜與交通入口 */}
      <section className="section">
        <div className="container">
          <div
            className="card"
            style={{
              padding: 36,
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 28,
              alignItems: 'center',
              borderColor: 'var(--gold-bronze)',
            }}
          >
            <div>
              <span className="section-eyebrow">參拜指引</span>
              <h2 className="section-title">歡迎十方善信蒞臨參香</h2>
              <p className="section-desc" style={{ marginBottom: 20 }}>
                {TEMPLE_INFO.openingNote}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <a
                  href={TEMPLE_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  開啟 Google 地圖導航 <ExternalLink size={16} />
                </a>
                <a
                  href={TEMPLE_INFO.facebookGroupUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  加入 Facebook 社團 <ExternalLink size={16} />
                </a>
              </div>
            </div>

            <div style={{ display: 'grid', gap: 14 }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <MapPin size={20} style={{ color: 'var(--gold-bronze)', marginTop: 3, flexShrink: 0 }} />
                <div>
                  <strong style={{ display: 'block' }}>宮址</strong>
                  <span>{TEMPLE_INFO.address}</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <Phone size={20} style={{ color: 'var(--gold-bronze)', marginTop: 3, flexShrink: 0 }} />
                <div>
                  <strong style={{ display: 'block' }}>聯絡電話</strong>
                  <a href={`tel:${TEMPLE_INFO.phone}`}>{TEMPLE_INFO.phone}</a>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <Clock size={20} style={{ color: 'var(--gold-bronze)', marginTop: 3, flexShrink: 0 }} />
                <div>
                  <strong style={{ display: 'block' }}>開放時間</strong>
                  <span>{TEMPLE_INFO.openingHours}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}


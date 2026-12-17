import { Calendar, Clock, ExternalLink, MapPin, Navigation, Phone, Users } from 'lucide-react';
import { TEMPLE_INFO } from '../data/templeInfo';

export function VisitPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span
            className="seal-badge"
            style={{ borderColor: '#D9B36C', color: '#D9B36C', marginBottom: 12 }}
          >
            參拜與交通
          </span>
          <h1>蒞臨員林至賢宮參香指引</h1>
          <p>
            彙整本宮地址、開放參拜時段、年度重要慶典日期及 Facebook 官方社團聯繫方式。
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2">
            {/* 基本聯絡與交通 */}
            <div className="card" style={{ padding: 32 }}>
              <span className="section-eyebrow">基本資訊</span>
              <h2 className="section-title" style={{ fontSize: '1.6rem' }}>
                宮址與開放時間
              </h2>

              <div style={{ display: 'grid', gap: 18, marginBottom: 28 }}>
                <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <MapPin size={20} style={{ color: 'var(--gold-bronze)', marginTop: 4, flexShrink: 0 }} />
                  <div>
                    <strong>現址</strong>
                    <div>{TEMPLE_INFO.address}</div>
                    <div style={{ fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
                      {TEMPLE_INFO.formerAddress}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <Phone size={20} style={{ color: 'var(--gold-bronze)', marginTop: 4, flexShrink: 0 }} />
                  <div>
                    <strong>聯絡電話</strong>
                    <div>
                      <a href={`tel:${TEMPLE_INFO.phone}`} style={{ fontWeight: 500 }}>
                        {TEMPLE_INFO.phone}
                      </a>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <Clock size={20} style={{ color: 'var(--gold-bronze)', marginTop: 4, flexShrink: 0 }} />
                  <div>
                    <strong>開放時間</strong>
                    <div>{TEMPLE_INFO.openingHours}</div>
                    <div style={{ fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
                      {TEMPLE_INFO.openingNote}
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <a
                  href={TEMPLE_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <Navigation size={16} /> Google 地圖導航 <ExternalLink size={15} />
                </a>
                <a
                  href={`tel:${TEMPLE_INFO.phone}`}
                  className="btn btn-outline"
                >
                  <Phone size={16} /> 撥打電話確認
                </a>
              </div>
            </div>

            {/* 線上社群與動態 */}
            <div
              className="card"
              style={{
                padding: 32,
                background: 'linear-gradient(145deg, #4A2511 0%, #35190B 100%)',
                color: '#FFF9EE',
                borderColor: '#C6923A',
                boxShadow:
                  'inset 0 0 0 5px #4A2511, inset 0 0 0 6px rgba(232, 196, 118, 0.35), 0 8px 24px rgba(74, 37, 17, 0.16)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 24,
              }}
            >
              <div>
                <span
                  className="seal-badge"
                  style={{ borderColor: '#D9B36C', color: '#D9B36C', marginBottom: 14 }}
                >
                  線上交流
                </span>
                <h2 style={{ color: '#F6F3EC', fontSize: '1.6rem', marginBottom: 12 }}>
                  Facebook 官方社團
                </h2>
                <p style={{ color: 'rgba(246, 243, 236, 0.84)' }}>
                  本宮日常法會紀錄、進香行程公告、冬令救濟與信眾互動消息皆會於 Facebook 社團同步分享。歡迎十方善信加入社團，即時掌握最新廟務動態。
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <a
                  href={TEMPLE_INFO.facebookGroupUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold"
                >
                  <Users size={17} /> 前往員林至賢宮 FB 社團 <ExternalLink size={15} />
                </a>
                <span style={{ fontSize: '0.84rem', color: 'rgba(246, 243, 236, 0.65)' }}>
                  註：團體參香、問事或法會報名諮詢，歡迎先透過電話聯繫廟方確認時程。
                </span>
              </div>
            </div>
          </div>

          {/* 年度重要慶典 */}
          <div style={{ marginTop: 48 }}>
            <div className="section-header">
              <span className="section-eyebrow">歲時祭典</span>
              <h2 className="section-title">年度重要慶典節日</h2>
            </div>

            <div className="grid-3">
              {TEMPLE_INFO.festivals.map((festival) => (
                <article key={festival.lunarDate} className="card" style={{ padding: 24 }}>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      color: 'var(--gold-bronze)',
                      fontWeight: 600,
                      marginBottom: 8,
                    }}
                  >
                    <Calendar size={16} />
                    <span>{festival.lunarDate}</span>
                  </div>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: 8 }}>{festival.title}</h3>
                  <p style={{ margin: 0, color: 'var(--ink-muted)', fontSize: '0.94rem' }}>
                    {festival.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}


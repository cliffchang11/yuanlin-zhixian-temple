import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HISTORY_MILESTONES } from '../data/history';
import { TempleVisual } from '../components/TempleVisual';

export function HistoryPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span
            className="seal-badge"
            style={{ borderColor: '#D9B36C', color: '#D9B36C', marginBottom: 12 }}
          >
            宮廟沿革
          </span>
          <h1>從「明安堂」到「員林至賢宮」的百年香火脈絡</h1>
          <p>
            由早期大饒里家宅揮鸞濟世啟始，歷經地方仕紳與十方善信齊心建廟、擴建二樓天母聖殿與重修竣工，見證員林在地的信仰傳承。
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gap: 28, position: 'relative' }}>
            {HISTORY_MILESTONES.map((item, idx) => (
              <article
                key={item.id}
                className="card"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                  alignItems: 'stretch',
                }}
              >
                <div style={{ padding: 30 }}>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      gap: 10,
                      marginBottom: 10,
                    }}
                  >
                    <span className="seal-badge">{item.era}</span>
                    <span style={{ color: 'var(--gold-bronze)', fontWeight: 600 }}>
                      {item.year}
                    </span>
                  </div>
                  <h2 style={{ fontSize: '1.4rem', marginBottom: 12 }}>
                    {idx + 1}. {item.title}
                  </h2>
                  <p style={{ margin: 0, color: 'var(--ink-text)' }}>{item.description}</p>
                </div>

                <TempleVisual
                  imageSrc={item.imageSrc}
                  alt={item.title}
                  motif={idx === 3 ? 'jinmu' : idx === 0 ? 'sages' : 'temple'}
                  tone={idx === 3 ? 'warm' : 'dark'}
                  height="100%"
                />
              </article>
            ))}
          </div>

          <div style={{ marginTop: 48, textAlign: 'center' }}>
            <Link to="/deities" className="btn btn-primary">
              認識本宮奉祀神尊 <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}


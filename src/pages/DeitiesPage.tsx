import { Calendar } from 'lucide-react';
import { DEITIES } from '../data/deities';
import { TempleVisual } from '../components/TempleVisual';

export function DeitiesPage() {
  const firstFloor = DEITIES.find((d) => d.floor === '1F');
  const secondFloor = DEITIES.find((d) => d.floor === '2F');
  const companions = DEITIES.filter((d) => d.floor === 'companion');

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span
            className="seal-badge"
            style={{ borderColor: '#D9B36C', color: '#D9B36C', marginBottom: 12 }}
          >
            神尊介紹
          </span>
          <h1>諸神護佑・聖殿分祀</h1>
          <p>
            一樓正殿主祀開基北極玄天上帝，二樓天母聖殿恭祀無極瑤池金母大天尊，殿內並陪祀多位道教尊神與明安堂一脈仙真。
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'grid', gap: 40 }}>
          {/* 一樓正殿：北極玄天上帝 */}
          {firstFloor && (
            <article
              className="card"
              style={{
                background: 'linear-gradient(145deg, #4A2511 0%, #35190B 100%)',
                color: '#FFF9EE',
                borderColor: '#C6923A',
                boxShadow:
                  'inset 0 0 0 5px #4A2511, inset 0 0 0 6px rgba(232, 196, 118, 0.35), 0 8px 24px rgba(74, 37, 17, 0.16)',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              }}
            >
              <TempleVisual
                imageSrc={firstFloor.imageSrc}
                alt={firstFloor.name}
                motif={firstFloor.motif}
                tone="dark"
                height="100%"
              />
              <div style={{ padding: 36 }}>
                <span
                  className="seal-badge"
                  style={{ borderColor: '#D9B36C', color: '#D9B36C', marginBottom: 12 }}
                >
                  {firstFloor.hall}
                </span>
                <h2 style={{ color: '#F6F3EC', fontSize: '1.85rem', marginBottom: 6 }}>
                  {firstFloor.name}
                </h2>
                <p style={{ color: '#D9B36C', marginTop: 0, marginBottom: 16, fontWeight: 500 }}>
                  {firstFloor.title}
                </p>
                {firstFloor.lunarBirthday && (
                  <p
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      fontSize: '0.9rem',
                      color: '#E8D5A7',
                      marginBottom: 14,
                    }}
                  >
                    <Calendar size={15} /> 聖誕日：{firstFloor.lunarBirthday}
                  </p>
                )}
                <p style={{ color: 'rgba(246, 243, 236, 0.9)', marginBottom: 12 }}>
                  {firstFloor.summary}
                </p>
                <p style={{ color: 'rgba(246, 243, 236, 0.78)', margin: 0 }}>
                  {firstFloor.details}
                </p>
              </div>
            </article>
          )}

          {/* 二樓天母聖殿：無極瑤池金母大天尊（暖金光暈區隔） */}
          {secondFloor && (
            <article
              className="tianmu-hall"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: 28,
                alignItems: 'center',
              }}
            >
              <div>
                <span className="seal-badge" style={{ marginBottom: 12 }}>
                  {secondFloor.hall}
                </span>
                <h2 style={{ fontSize: '1.85rem', marginBottom: 6 }}>{secondFloor.name}</h2>
                <p style={{ color: '#8A5E1E', marginTop: 0, marginBottom: 16, fontWeight: 600 }}>
                  {secondFloor.title}
                </p>
                {secondFloor.lunarBirthday && (
                  <p
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      fontSize: '0.9rem',
                      color: '#8A5E1E',
                      marginBottom: 14,
                    }}
                  >
                    <Calendar size={15} /> 紀念日：{secondFloor.lunarBirthday}
                  </p>
                )}
                <p style={{ marginBottom: 12 }}>{secondFloor.summary}</p>
                <p style={{ color: 'var(--ink-muted)', margin: 0 }}>{secondFloor.details}</p>
              </div>

              <div
                style={{
                  borderRadius: 12,
                  overflow: 'hidden',
                  border: '1px solid var(--mu-warm-border)',
                }}
              >
                <TempleVisual
                  imageSrc={secondFloor.imageSrc}
                  alt={secondFloor.name}
                  motif={secondFloor.motif}
                  tone="warm"
                  height={280}
                />
              </div>
            </article>
          )}

          {/* 陪祀與同祀尊神 */}
          <div>
            <div className="section-header">
              <span className="section-eyebrow">同祀護法</span>
              <h2 className="section-title">殿內陪祀與同祀仙真</h2>
            </div>

            <div className="grid-3">
              {companions.map((deity) => (
                <article key={deity.id} className="card">
                  <TempleVisual
                    imageSrc={deity.imageSrc}
                    alt={deity.name}
                    motif={deity.motif}
                    height={170}
                  />
                  <div style={{ padding: 22 }}>
                    <span className="seal-badge" style={{ marginBottom: 10 }}>
                      {deity.hall}
                    </span>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: 4 }}>{deity.name}</h3>
                    <p
                      style={{
                        fontSize: '0.88rem',
                        color: 'var(--gold-bronze)',
                        marginTop: 0,
                        marginBottom: 10,
                        fontWeight: 500,
                      }}
                    >
                      {deity.title}
                    </p>
                    <p style={{ fontSize: '0.94rem', marginBottom: 8 }}>{deity.summary}</p>
                    <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)', margin: 0 }}>
                      {deity.details}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}


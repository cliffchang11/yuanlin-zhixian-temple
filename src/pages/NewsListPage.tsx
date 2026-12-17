import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import { filterNewsByCategory, NEWS_CATEGORIES, type NewsCategory } from '../data/news';
import { TempleVisual } from '../components/TempleVisual';

export function NewsListPage() {
  const [activeCategory, setActiveCategory] = useState<NewsCategory>('全部');
  const articles = filterNewsByCategory(activeCategory);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span
            className="seal-badge"
            style={{ borderColor: '#D9B36C', color: '#D9B36C', marginBottom: 12 }}
          >
            最新消息
          </span>
          <h1>宮廟動態・慶典與公益紀實</h1>
          <p>
            彙整員林至賢宮年度祭典預告、友宮參香交流、冬令救濟公益行動與廟務公告。
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* 分類篩選列 */}
          <div
            role="group"
            aria-label="消息分類篩選"
            style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 32 }}
          >
            {NEWS_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  className={`btn ${isSelected ? 'btn-primary' : 'btn-outline'}`}
                  style={{ padding: '8px 18px', fontSize: '0.9rem' }}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {articles.length === 0 ? (
            <div className="card" style={{ padding: 40, textAlign: 'center' }}>
              <p style={{ margin: 0, color: 'var(--ink-muted)' }}>目前此分類尚無最新消息。</p>
            </div>
          ) : (
            <div className="grid-3">
              {articles.map((article) => (
                <article
                  key={article.slug}
                  className="card"
                  style={{ display: 'flex', flexDirection: 'column' }}
                >
                  <TempleVisual
                    imageSrc={article.imageSrc}
                    alt={article.title}
                    motif="news"
                    height={170}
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
                    <h2 style={{ fontSize: '1.16rem', margin: 0 }}>{article.title}</h2>
                    <p
                      style={{
                        fontSize: '0.92rem',
                        color: 'var(--ink-muted)',
                        margin: 0,
                        flex: 1,
                      }}
                    >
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
          )}
        </div>
      </section>
    </>
  );
}


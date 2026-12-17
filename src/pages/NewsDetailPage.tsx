import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, ExternalLink } from 'lucide-react';
import { getNewsBySlug } from '../data/news';
import { TEMPLE_INFO } from '../data/templeInfo';
import { TempleVisual } from '../components/TempleVisual';

export function NewsDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getNewsBySlug(slug) : undefined;

  if (!article) {
    return (
      <section className="section">
        <div className="container" style={{ maxWidth: 680 }}>
          <div className="card" style={{ padding: 40, textAlign: 'center' }}>
            <h1 style={{ fontSize: '1.6rem', marginBottom: 12 }}>查無此則消息</h1>
            <p style={{ color: 'var(--ink-muted)', marginBottom: 24 }}>
              您查詢的公告或新聞可能已移至他處或網址有誤。
            </p>
            <Link to="/news" className="btn btn-primary">
              <ArrowLeft size={16} /> 返回最新消息列表
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <article className="section">
      <div className="container" style={{ maxWidth: 820 }}>
        <div style={{ marginBottom: 20 }}>
          <Link
            to="/news"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              color: 'var(--gold-bronze)',
              fontWeight: 500,
            }}
          >
            <ArrowLeft size={16} /> 返回最新消息列表
          </Link>
        </div>

        <div className="card" style={{ overflow: 'hidden' }}>
          <TempleVisual
            imageSrc={article.imageSrc}
            alt={article.title}
            motif="news"
            height={280}
          />
          <div style={{ padding: '32px 36px' }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: 12,
                marginBottom: 14,
              }}
            >
              <span className="seal-badge">{article.category}</span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  color: 'var(--ink-muted)',
                  fontSize: '0.9rem',
                }}
              >
                <Calendar size={15} /> {article.date}
                {article.lunarDate ? `（${article.lunarDate}）` : ''}
              </span>
            </div>

            <h1 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.1rem)', marginBottom: 20 }}>
              {article.title}
            </h1>

            <div style={{ display: 'grid', gap: 16, fontSize: '1.02rem' }}>
              {article.content.map((paragraph, idx) => (
                <p key={idx} style={{ margin: 0 }}>
                  {paragraph}
                </p>
              ))}
            </div>

            <div
              style={{
                marginTop: 32,
                paddingTop: 24,
                borderTop: '1px solid var(--border-subtle)',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <Link to="/news" className="btn btn-outline">
                <ArrowLeft size={16} /> 返回消息列表
              </Link>
              <a
                href={TEMPLE_INFO.facebookGroupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                前往 Facebook 社團追蹤最新動態 <ExternalLink size={15} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}


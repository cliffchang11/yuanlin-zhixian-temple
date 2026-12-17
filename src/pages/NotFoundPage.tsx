import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 640 }}>
        <div className="card" style={{ padding: 48, textAlign: 'center' }}>
          <span className="seal-badge" style={{ marginBottom: 14 }}>
            頁面不存在
          </span>
          <h1 style={{ fontSize: '1.8rem', marginBottom: 12 }}>找不到您造訪的頁面</h1>
          <p style={{ color: 'var(--ink-muted)', marginBottom: 24 }}>
            請確認網址是否正確，或回到員林至賢宮首頁繼續瀏覽。
          </p>
          <Link to="/" className="btn btn-primary">
            <ArrowLeft size={16} /> 回到首頁
          </Link>
        </div>
      </div>
    </section>
  );
}


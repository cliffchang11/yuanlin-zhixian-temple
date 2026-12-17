import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, ExternalLink } from 'lucide-react';
import { NAV_ITEMS, TEMPLE_INFO } from '../data/templeInfo';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h3>{TEMPLE_INFO.name}</h3>
            <p style={{ margin: '0 0 14px', maxWidth: 360 }}>
              肇基於早期大饒里「明安堂」扶鸞濟世傳統，一樓主祀北極玄天上帝，二樓天母聖殿恭祀無極瑤池金母大天尊，守護員林地方平安。
            </p>
            <a
              href={TEMPLE_INFO.facebookGroupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light"
              style={{ padding: '8px 16px', fontSize: '0.88rem' }}
            >
              前往 Facebook 官方社團 <ExternalLink size={15} />
            </a>
          </div>

          <div>
            <h3>網站導覽</h3>
            <ul className="footer-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link to={item.path}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3>參拜資訊</h3>
            <ul className="footer-links" style={{ fontSize: '0.92rem' }}>
              <li style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                <MapPin size={16} style={{ marginTop: 4, flexShrink: 0, color: '#D9B36C' }} />
                <span>{TEMPLE_INFO.address}</span>
              </li>
              <li style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <Phone size={16} style={{ flexShrink: 0, color: '#D9B36C' }} />
                <a href={`tel:${TEMPLE_INFO.phone}`}>{TEMPLE_INFO.phone}</a>
              </li>
              <li style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                <Clock size={16} style={{ marginTop: 4, flexShrink: 0, color: '#D9B36C' }} />
                <span>{TEMPLE_INFO.openingHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {TEMPLE_INFO.name}．彰化縣員林市</span>
          <span>北極玄天上帝・無極瑤池金母大天尊</span>
        </div>
      </div>
    </footer>
  );
}


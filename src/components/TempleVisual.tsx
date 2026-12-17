import { useState } from 'react';
import type { DeityMotif } from '../data/deities';

export type VisualMotif = DeityMotif | 'temple' | 'news';

interface TempleVisualProps {
  imageSrc?: string;
  alt: string;
  motif?: VisualMotif;
  tone?: 'dark' | 'warm';
  height?: number | string;
  className?: string;
}

const MOTIF_LABEL: Record<VisualMotif, string> = {
  xuanwu: '北極玄天・七星鎮守',
  jinmu: '瑤池金母・蓮華慈光',
  jigong: '濟世禪心・自在渡眾',
  nezha: '忠勇護法・風火安瀾',
  sages: '明安一脈・扶鸞傳承',
  temple: '員林至賢宮・巍峨廟貌',
  news: '至賢宮訊・香火傳芳',
};

function MotifIllustration({ motif, tone }: { motif: VisualMotif; tone: 'dark' | 'warm' }) {
  const isWarm = tone === 'warm' || motif === 'jinmu';
  const bg = isWarm ? '#F5E7C6' : '#101B2D';
  const strokeMain = isWarm ? '#9B6E2C' : '#D9B36C';
  const strokeSoft = isWarm ? 'rgba(155, 110, 44, 0.28)' : 'rgba(217, 179, 108, 0.22)';
  const textColor = isWarm ? '#6F4C19' : '#E8D5A7';

  return (
    <svg
      viewBox="0 0 400 240"
      width="100%"
      height="100%"
      role="img"
      aria-label={MOTIF_LABEL[motif]}
      preserveAspectRatio="xMidYMid slice"
      style={{ display: 'block' }}
    >
      <rect width="400" height="240" fill={bg} />

      {/* 外框窗花角線 */}
      <rect
        x="14"
        y="14"
        width="372"
        height="212"
        fill="none"
        stroke={strokeSoft}
        strokeWidth="1"
      />
      <path
        d="M14 34 H34 V14 M366 14 V34 H386 M14 206 H34 V226 M366 226 V206 H386"
        fill="none"
        stroke={strokeMain}
        strokeWidth="1.5"
      />

      {/* 背景太極星軌同心圓 */}
      <circle cx="200" cy="112" r="74" fill="none" stroke={strokeSoft} strokeWidth="1" />
      <circle
        cx="200"
        cy="112"
        r="56"
        fill="none"
        stroke={strokeMain}
        strokeWidth="1"
        strokeDasharray="4 4"
      />

      {motif === 'xuanwu' && (
        <g stroke={strokeMain} fill="none" strokeWidth="1.8">
          {/* 北斗七星宿連線意象 */}
          <polyline points="122,94 148,84 176,94 198,108 214,132 252,130 264,102" />
          {[
            [122, 94],
            [148, 84],
            [176, 94],
            [198, 108],
            [214, 132],
            [252, 130],
            [264, 102],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="3.2" fill={strokeMain} />
          ))}
          <line x1="200" y1="48" x2="200" y2="176" strokeWidth="1" strokeDasharray="3 3" />
        </g>
      )}

      {motif === 'jinmu' && (
        <g stroke={strokeMain} fill="none" strokeWidth="1.6">
          {/* 瑤池金蓮幾何花瓣 */}
          <path d="M200 58 C218 82, 218 112, 200 142 C182 112, 182 82, 200 58 Z" />
          <path d="M200 72 C230 88, 238 116, 200 142 C162 116, 170 88, 200 72 Z" />
          <path d="M150 124 Q200 154 250 124" />
          <circle cx="200" cy="100" r="6" fill={strokeMain} />
        </g>
      )}

      {motif === 'temple' && (
        <g stroke={strokeMain} fill="none" strokeWidth="1.8">
          {/* 飛檐廟宇建築剪影 */}
          <path d="M110 106 Q200 72 290 106" />
          <path d="M126 118 Q200 90 274 118" />
          <line x1="145" y1="118" x2="145" y2="164" />
          <line x1="200" y1="104" x2="200" y2="164" />
          <line x1="255" y1="118" x2="255" y2="164" />
          <line x1="120" y1="164" x2="280" y2="164" />
        </g>
      )}

      {(motif === 'jigong' || motif === 'nezha' || motif === 'sages' || motif === 'news') && (
        <g stroke={strokeMain} fill="none" strokeWidth="1.6">
          <polygon points="200,66 238,112 200,158 162,112" />
          <circle cx="200" cy="112" r="18" />
          <circle cx="200" cy="112" r="4" fill={strokeMain} />
        </g>
      )}

      <text
        x="200"
        y="204"
        textAnchor="middle"
        fill={textColor}
        fontSize="12"
        letterSpacing="3"
        fontFamily="Noto Serif TC, serif"
      >
        {MOTIF_LABEL[motif]}
      </text>
    </svg>
  );
}

/**
 * 實景照片優先元件：
 * 當提供 imageSrc 且成功載入時顯示實拍照片；若尚未提供或載入失敗，則自動顯示對應的東方美學 SVG 圖騰。
 */
export function TempleVisual({
  imageSrc,
  alt,
  motif = 'temple',
  tone = 'dark',
  height = 220,
  className = '',
}: TempleVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(imageSrc) && !imgFailed;

  return (
    <div
      className={className}
      style={{
        height,
        width: '100%',
        overflow: 'hidden',
        position: 'relative',
        backgroundColor: tone === 'warm' ? '#F5E7C6' : '#101B2D',
      }}
    >
      {showImage ? (
        <img
          src={imageSrc}
          alt={alt}
          onError={() => setImgFailed(true)}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      ) : (
        <MotifIllustration motif={motif} tone={tone} />
      )}
    </div>
  );
}


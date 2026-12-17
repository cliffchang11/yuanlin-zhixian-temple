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
  // 古色古香配色：暖朱紅檀木底 vs 暖金宣紙底
  const bg = isWarm ? '#FBF0D4' : '#6A1F18';
  const innerBg = isWarm ? '#FDF6E4' : '#571812';
  const strokeMain = isWarm ? '#9B6520' : '#E8C476';
  const strokeSoft = isWarm ? 'rgba(155, 101, 32, 0.28)' : 'rgba(232, 196, 118, 0.28)';
  const textColor = isWarm ? '#6F4212' : '#FBE9BE';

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
      <rect x="10" y="10" width="380" height="220" fill={innerBg} stroke={strokeMain} strokeWidth="1.2" />
      <rect x="16" y="16" width="368" height="208" fill="none" stroke={strokeSoft} strokeWidth="1" />

      {/* 傳統中式窗花回紋角隅 */}
      <path
        d="M16 38 H32 V24 H24 V30 H38 V16 M384 38 H368 V24 H376 V30 H362 V16 M16 202 H32 V216 H24 V210 H38 V224 M384 202 H368 V216 H376 V210 H362 V224"
        fill="none"
        stroke={strokeMain}
        strokeWidth="1.4"
      />

      {/* 對稱宮燈意象（左右兩側） */}
      {[-1, 1].map((side) => {
        const cx = side === -1 ? 56 : 344;
        return (
          <g key={side} stroke={strokeMain} fill="none" strokeWidth="1.2" opacity="0.85">
            <line x1={cx} y1="16" x2={cx} y2="42" />
            <ellipse cx={cx} cy="56" rx="10" ry="14" />
            <line x1={cx} y1="42" x2={cx} y2="70" />
            <line x1={cx - 5} y1="70" x2={cx - 5} y2="82" />
            <line x1={cx} y1="70" x2={cx} y2="86" />
            <line x1={cx + 5} y1="70" x2={cx + 5} y2="82" />
          </g>
        );
      })}

      {/* 中央祥雲圓環 */}
      <circle cx="200" cy="112" r="70" fill="none" stroke={strokeSoft} strokeWidth="1" />
      <circle
        cx="200"
        cy="112"
        r="54"
        fill="none"
        stroke={strokeMain}
        strokeWidth="1.1"
        strokeDasharray="5 3"
      />

      {motif === 'temple' && (
        <g stroke={strokeMain} fill="none" strokeWidth="1.7">
          {/* 傳統雙層燕尾飛檐屋脊 */}
          <path d="M98 92 Q150 96 200 74 Q250 96 302 92" />
          <path d="M114 102 Q200 84 286 102" />
          <path d="M108 120 Q155 122 200 106 Q245 122 292 120" />
          {/* 屋脊寶頂與柱廊 */}
          <circle cx="200" cy="70" r="3.5" fill={strokeMain} />
          <line x1="138" y1="120" x2="138" y2="164" />
          <line x1="176" y1="114" x2="176" y2="164" />
          <line x1="224" y1="114" x2="224" y2="164" />
          <line x1="262" y1="120" x2="262" y2="164" />
          <line x1="116" y1="164" x2="284" y2="164" strokeWidth="2" />
          <line x1="108" y1="170" x2="292" y2="170" strokeWidth="1.2" />
        </g>
      )}

      {motif === 'xuanwu' && (
        <g stroke={strokeMain} fill="none" strokeWidth="1.7">
          {/* 北斗七星宿連線 */}
          <polyline points="124,96 150,86 176,96 198,110 214,132 252,130 264,104" />
          {[
            [124, 96],
            [150, 86],
            [176, 96],
            [198, 110],
            [214, 132],
            [252, 130],
            [264, 104],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="3.2" fill={strokeMain} />
          ))}
          <line x1="200" y1="50" x2="200" y2="174" strokeWidth="1" strokeDasharray="3 3" />
        </g>
      )}

      {motif === 'jinmu' && (
        <g stroke={strokeMain} fill="none" strokeWidth="1.6">
          {/* 瑤池金蓮寶座 */}
          <path d="M200 58 C218 82, 218 112, 200 142 C182 112, 182 82, 200 58 Z" />
          <path d="M200 72 C230 88, 238 116, 200 142 C162 116, 170 88, 200 72 Z" />
          <path d="M148 128 Q200 156 252 128" />
          <circle cx="200" cy="100" r="6" fill={strokeMain} />
        </g>
      )}

      {(motif === 'jigong' || motif === 'nezha' || motif === 'sages' || motif === 'news') && (
        <g stroke={strokeMain} fill="none" strokeWidth="1.6">
          {/* 傳統方勝／香篆紋飾 */}
          <polygon points="200,66 240,112 200,158 160,112" />
          <rect x="176" y="88" width="48" height="48" />
          <circle cx="200" cy="112" r="14" />
          <circle cx="200" cy="112" r="4" fill={strokeMain} />
        </g>
      )}

      {/* 匾額式底名牌 */}
      <rect
        x="110"
        y="184"
        width="180"
        height="26"
        rx="3"
        fill={isWarm ? '#F3DFB0' : '#4A1510'}
        stroke={strokeMain}
        strokeWidth="1"
      />
      <text
        x="200"
        y="201"
        textAnchor="middle"
        fill={textColor}
        fontSize="12"
        letterSpacing="3"
        fontFamily="LXGW WenKai TC, BiauKai, Noto Serif TC, serif"
      >
        {MOTIF_LABEL[motif]}
      </text>
    </svg>
  );
}

/**
 * 實景照片優先元件：
 * 當提供 imageSrc 且成功載入時顯示實拍照片；若尚未提供或載入失敗，則自動顯示對應的古風東方圖騰 SVG。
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
        backgroundColor: tone === 'warm' ? '#FBF0D4' : '#6A1F18',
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

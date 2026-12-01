import { useState } from 'react';

/**
 * การ์ดมีมแบบคลาสสิก รองรับทั้งโหมดย่อ (ระหว่างตอบคำถาม) และโหมดใหญ่ (หน้าสรุปผล)
 */
export default function MemeCard({
  image,
  topCaption,
  bottomCaption,
  badge,
  variant = 'pass', // 'pass' | 'fail'
  compact = false,
}) {
  const [imageError, setImageError] = useState(false);

  return (
    <div
      className={`meme-card meme-card--${variant} ${compact ? 'meme-card--compact' : 'meme-card--hero'}`}
    >
      {badge && <div className="meme-card__badge">{badge}</div>}

      <div className="meme-card__frame">
        {!imageError ? (
          <img
            src={image}
            alt={topCaption || 'Meme reaction'}
            className="meme-card__image"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="meme-card__fallback" aria-label="Meme fallback">
            <span>{variant === 'pass' ? '🥳💖' : '😭💔'}</span>
          </div>
        )}

        {topCaption && (
          <div className="meme-card__caption meme-card__caption--top">{topCaption}</div>
        )}
        {bottomCaption && (
          <div className="meme-card__caption meme-card__caption--bottom">{bottomCaption}</div>
        )}
      </div>
    </div>
  );
}

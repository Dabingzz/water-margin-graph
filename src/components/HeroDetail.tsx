import React from 'react';
import type { HeroNode } from '../types';
import './HeroDetail.css';

interface HeroDetailProps {
  hero: HeroNode | null;
  relatedHeroes: { id: string; name: string; relation: string }[];
  onClose: () => void;
  onHeroClick: (heroId: string) => void;
}

export const HeroDetail: React.FC<HeroDetailProps> = ({
  hero,
  relatedHeroes,
  onClose,
  onHeroClick
}) => {
  if (!hero) return null;

  return (
    <div className="hero-detail-sidebar">
      <div className="hero-detail-header">
        <h2>{hero.name}</h2>
        <button className="close-button" onClick={onClose}>✕</button>
      </div>

      <div className="hero-detail-content">
        <div className="hero-main-info">
          <div className="hero-nickname">{hero.nickname}</div>
          <div className="hero-star">{hero.star}</div>
          <div className="hero-rank">梁山排座 第{hero.rank}位</div>
        </div>

        <div className="hero-section">
          <h3>基本信息</h3>
          <div className="info-row">
            <span className="info-label">星组：</span>
            <span className={`info-value ${hero.star_group === '天罡星' ? 'tiangang' : 'disha'}`}>
              {hero.star_group}
            </span>
          </div>
          {hero.aliases.length > 0 && (
            <div className="info-row">
              <span className="info-label">别称：</span>
              <span className="info-value">{hero.aliases.join('、')}</span>
            </div>
          )}
          <div className="info-row">
            <span className="info-label">原身份：</span>
            <span className="info-value">{hero.original_identity}</span>
          </div>
          <div className="info-row">
            <span className="info-label">上山前：</span>
            <span className="info-value">{hero.pre_liangshan_faction}</span>
          </div>
          <div className="info-row">
            <span className="info-label">梁山职司：</span>
            <span className="info-value">{hero.liangshan_role}</span>
          </div>
        </div>

        <div className="hero-section">
          <h3>人物简介</h3>
          <p className="hero-summary">{hero.summary}</p>
        </div>

        {hero.tags.length > 0 && (
          <div className="hero-section">
            <h3>标签</h3>
            <div className="hero-tags">
              {hero.tags.map(tag => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
          </div>
        )}

        {relatedHeroes.length > 0 && (
          <div className="hero-section">
            <h3>相关人物 ({relatedHeroes.length})</h3>
            <div className="related-heroes">
              {relatedHeroes.map(related => (
                <div
                  key={related.id}
                  className="related-hero-item"
                  onClick={() => onHeroClick(related.id)}
                >
                  <span className="related-name">{related.name}</span>
                  <span className="related-relation">{related.relation}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

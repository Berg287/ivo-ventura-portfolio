import { describe, expect, it } from 'vitest';
import {
  PORTFOLIO_ITEMS,
  SERVICES,
  buildWhatsAppUrl,
  clampGalleryIndex,
  filterPortfolio,
  shouldHandleLightboxKey,
  sortPortfolioByDateDesc,
} from '../src/data/portfolio';

describe('portfolio data & helpers', () => {
  it('builds a properly encoded WhatsApp URL with pre-filled service text', () => {
    const url = buildWhatsAppUrl('5571999999999', 'Edição de Vídeo');
    expect(url).toContain('https://wa.me/5571999999999?text=');
    expect(url).toContain(encodeURIComponent('Edição de Vídeo'));
  });

  it('filters portfolio items by category and returns all on "all"', () => {
    expect(filterPortfolio(PORTFOLIO_ITEMS, 'all')).toHaveLength(PORTFOLIO_ITEMS.length);
    const events = filterPortfolio(PORTFOLIO_ITEMS, 'eventos');
    expect(events.length).toBeGreaterThan(0);
    expect(events.every((item) => item.category === 'eventos')).toBe(true);
  });

  it('keeps the 3 core services without editorial portraits', () => {
    expect(SERVICES).toHaveLength(3);
    const combinedText = SERVICES.map((s) => `${s.title} ${s.description}`).join(' ').toLowerCase();
    expect(combinedText).not.toContain('retrato editorial');
    expect(combinedText).not.toContain('retratos editoriais');
  });

  it('clamps and wraps gallery indices safely without out-of-bounds', () => {
    expect(clampGalleryIndex(0, 3)).toBe(0);
    expect(clampGalleryIndex(-1, 3)).toBe(2);
    expect(clampGalleryIndex(3, 3)).toBe(0);
    expect(clampGalleryIndex(1, 0)).toBe(0);
  });

  it('guards Lightbox keyboard shortcuts during video focus and fullscreen', () => {
    expect(shouldHandleLightboxKey('Escape', 'DIV', false, false)).toBe('close');
    expect(shouldHandleLightboxKey('Escape', 'VIDEO', true, false)).toBe('ignore');
    expect(shouldHandleLightboxKey('Escape', 'DIV', false, true)).toBe('ignore');
    expect(shouldHandleLightboxKey('ArrowRight', 'VIDEO', false, false)).toBe('ignore');
    expect(shouldHandleLightboxKey('ArrowLeft', 'BUTTON', false, false)).toBe('prev');
    expect(shouldHandleLightboxKey('ArrowRight', 'BUTTON', false, false)).toBe('next');
  });

  it('sorts portfolio items strictly from newest to oldest by publishedAt', () => {
    const reversed = [...PORTFOLIO_ITEMS].reverse();
    const sorted = sortPortfolioByDateDesc(reversed);
    for (let i = 1; i < sorted.length; i++) {
      expect(new Date(sorted[i - 1].publishedAt).getTime()).toBeGreaterThanOrEqual(
        new Date(sorted[i].publishedAt).getTime()
      );
    }
    expect(sorted[0].id).toBe('ct-oto-segundo');
  });
});

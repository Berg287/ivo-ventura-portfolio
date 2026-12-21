#!/usr/bin/env node
/**
 * Sincroniza automaticamente as postagens mais recentes do @ivodomkt
 * usando a Instagram Graph API oficial (conta Criador/Comercial),
 * salvando em ordem mais recente -> mais antiga em public/data/instagram-feed.json
 * com suporte a reprodução direta de vídeo MP4 (media_url).
 *
 * Uso local:
 *   INSTAGRAM_ACCESS_TOKEN="seu_token" node scripts/sync-instagram.mjs
 */
import fs from 'node:fs/promises';
import path from 'node:path';

const TOKEN = process.env.INSTAGRAM_ACCESS_TOKEN;
const OUTPUT_PATH = path.resolve(process.cwd(), 'public/data/instagram-feed.json');
const LIMIT = Number(process.env.INSTAGRAM_FEED_LIMIT || 12);

if (!TOKEN) {
  console.error('Erro: defina a variável de ambiente INSTAGRAM_ACCESS_TOKEN.');
  process.exit(1);
}

function inferCategory(caption = '') {
  const lower = caption.toLowerCase();
  if (/festa|aftermovie|evento|corporativo|inaugura|drone|show|palco|cerim/.test(lower)) {
    return { category: 'eventos', badge: 'Evento · Cobertura' };
  }
  if (/foto|fotografia|ensaio|automotivo|carro|comercial/.test(lower)) {
    return { category: 'foto', badge: 'Fotografia · Visual' };
  }
  return { category: 'edicao', badge: 'Reel · Edição' };
}

function buildTitle(caption = '', index = 0) {
  const firstLine = caption
    .split('\n')
    .map((l) => l.trim())
    .find(Boolean);
  if (!firstLine) return `Produção @ivodomkt #${index + 1}`;
  return firstLine.length > 56 ? `${firstLine.slice(0, 53)}...` : firstLine;
}

function buildEmbedUrl(permalink = '') {
  const clean = permalink.replace(/\/+$/, '');
  return `${clean}/embed/`;
}

async function main() {
  const fields = 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp';
  const endpoint = `https://graph.instagram.com/me/media?fields=${fields}&limit=${LIMIT}&access_token=${encodeURIComponent(TOKEN)}`;

  const response = await fetch(endpoint);
  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Instagram Graph API falhou (${response.status}): ${body}`);
  }

  const json = await response.json();
  const rawItems = Array.isArray(json.data) ? json.data : [];

  const normalized = rawItems
    .map((post, idx) => {
      const { category, badge } = inferCategory(post.caption);
      const isVideo = post.media_type === 'VIDEO' || post.media_type === 'REELS';
      const coverUrl = isVideo ? post.thumbnail_url || post.media_url : post.media_url;
      const videoUrl = isVideo ? post.media_url : undefined;
      const title = buildTitle(post.caption, idx);

      return {
        id: `ig-${post.id}`,
        title,
        subtitle: '@ivodomkt · Instagram',
        category,
        badge,
        aspectRatio: '9/16',
        publishedAt: post.timestamp,
        coverUrl,
        ...(videoUrl ? { videoUrl } : {}),
        instagramUrl: post.permalink,
        media: videoUrl
          ? [{ type: 'video', src: videoUrl, poster: coverUrl, alt: title }]
          : [{ type: 'instagram', src: buildEmbedUrl(post.permalink), alt: title }],
      };
    })
    .filter((item) => Boolean(item.coverUrl))
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

  if (normalized.length === 0) {
    console.warn('Nenhum post válido retornado; mantendo feed atual intacto.');
    return;
  }

  await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
  await fs.writeFile(OUTPUT_PATH, `${JSON.stringify(normalized, null, 2)}\n`, 'utf8');
  console.log(`Sincronizados ${normalized.length} posts (mais recente -> mais antigo) em ${OUTPUT_PATH}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

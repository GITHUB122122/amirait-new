import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';
import { ImageResponse } from 'next/og';

export const alt = 'Amirait. Building what’s next. Websites, apps, AI solutions and automation.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// The homepage opening as one picture: page structure on the left, the finished website on the right.
async function screen() {
  const file = (n) => join(process.cwd(), 'public/screens', n);
  const [W, H, line] = [900, 500, 150];
  const shot = await sharp(file('kedari.webp')).resize(W, H).extract({ left: line, top: 0, width: W - line, height: H }).toBuffer();
  const lines = await sharp(file('build/kedari-ink.webp')).resize(W, H).extract({ left: 0, top: 0, width: line, height: H }).toBuffer();
  const edge = Buffer.from(`<svg width="${W}" height="${H}"><rect x="1" y="1" width="${W - 2}" height="${H - 2}" fill="none" stroke="#cfcabd" stroke-width="2"/><rect x="${line - 2}" width="4" height="${H}" fill="#1746f5"/></svg>`);
  const png = await sharp({ create: { width: W, height: H, channels: 3, background: '#f5f3ee' } })
    .composite([{ input: lines, left: 0, top: 0 }, { input: shot, left: line, top: 0 }, { input: edge, left: 0, top: 0 }]).png().toBuffer();
  return `data:image/png;base64,${png.toString('base64')}`;
}

export default async function OpengraphImage() {
  const [logo, picture] = await Promise.all([readFile(join(process.cwd(), 'public/brand/amirait-logo.png'), 'base64'), screen()]);
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: '#e3ded4', color: '#26282c' }}>
        <img src={picture} width={900} height={500} style={{ position: 'absolute', left: 480, top: 230 }} alt="" />
        <div style={{ position: 'absolute', left: 60, top: 0, width: 800, height: 630, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '50px 0 56px' }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <img src={`data:image/png;base64,${logo}`} width={230} height={61} alt="" />
            <div style={{ marginTop: 34, display: 'flex', flexDirection: 'column', fontSize: 112, fontWeight: 700, lineHeight: 0.95, letterSpacing: -6 }}><span>Building</span><span>what’s next.</span></div>
          </div>
          <div style={{ width: 380, fontSize: 30, lineHeight: 1.35 }}>Websites, apps, AI solutions and automation</div>
        </div>
      </div>
    ),
    size
  );
}

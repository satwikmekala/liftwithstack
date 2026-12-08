import assert from 'node:assert/strict';
import { test } from 'node:test';
import fs from 'node:fs';
const config = JSON.parse(fs.readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));

test('routine and Circle invite routes proxy internally to the existing Railway backend without claiming the homepage', () => {
  const backend = 'https://motivated-caring-production-04ef.up.railway.app';
  assert.deepEqual(config.rewrites, [
    { source: '/r', destination: `${backend}/r` },
    { source: '/r/:path*', destination: `${backend}/r/:path*` },
    { source: '/i/:path*', destination: `${backend}/i/:path*` },
    { source: '/staging/i/:path*', destination: `${backend}/staging/i/:path*` },
  ]);
  // A shared link's page never redirects on its own (no App Store bounce): the share server renders it.
  assert.equal(config.redirects, undefined);
  for (const source of ['/r/:path*', '/i/:path*', '/staging/i/:path*']) {
    const headers = config.headers.find(rule => rule.source === source).headers;
    assert.ok(headers.some(header => header.key === 'Cache-Control' && header.value === 'no-store'), source);
    assert.ok(headers.some(header => header.key === 'Referrer-Policy' && header.value === 'no-referrer'), source);
  }
});

test('AASA and preview assets remain available even when the Railway backend is unavailable', () => {
  const aasa = JSON.parse(fs.readFileSync(new URL('../public/.well-known/apple-app-site-association', import.meta.url), 'utf8'));
  // The App Store app opens routine links and Circle invitations. Stack Staging opens only its own invitations
  // (/staging/i/*): no path is claimed by both apps, so a link always opens the app whose server knows it.
  assert.deepEqual(aasa, { applinks: { apps: [], details: [
    { appID: '4JMBGPRDZG.com.liftwithstack.stack', paths: ['/r/*', '/i/*'] },
    { appID: '4JMBGPRDZG.com.liftwithstack.stack.staging', paths: ['/staging/i/*'] },
  ] } });
  const claimed = aasa.applinks.details.flatMap(detail => detail.paths);
  assert.equal(new Set(claimed).size, claimed.length, 'no path claimed twice');
  const header = config.headers.find(rule => rule.source === '/.well-known/apple-app-site-association');
  assert.ok(header.headers.some(h => h.key === 'Content-Type' && h.value === 'application/json'));
  const png = fs.readFileSync(new URL('../public/routine-share-assets/stack-routine-v1.png', import.meta.url));
  assert.equal(png.subarray(1, 4).toString(), 'PNG');
  assert.equal(png.readUInt32BE(16), 1200); assert.equal(png.readUInt32BE(20), 630);
  for (const face of ['BricolageGrotesque', 'HankenGrotesk', 'JetBrainsMono']) {
    const font = fs.readFileSync(new URL(`../public/routine-share-assets/${face}-Latin.woff2`, import.meta.url));
    assert.equal(font.subarray(0, 4).toString(), 'wOF2');
  }
});

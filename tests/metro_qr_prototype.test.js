const express = require('express');
const request = require('supertest');
const path = require('path');
const fs = require('fs');

const metroQrAiRouter = require('../src/routes/metroQrAi');

describe('Metro QR Prototype V2.2–V2.5 — Independent Verification', () => {
  const htmlPath = path.join(__dirname, '../public/metro-qr/index.html');
  const content = fs.readFileSync(htmlPath, 'utf8');

  test('1. Standalone HTML exists with noindex and all 16 MRT Line-6 stations', () => {
    expect(content).toContain('<meta name="robots" content="noindex, nofollow">');
    for (const st of ['uttara', 'uttaracenter', 'uttarasouth', 'pallabi', 'mirpur11', 'mirpur10', 'kazipara', 'shewrapara', 'agargaon', 'bijoysarani', 'farmgate', 'karwanbazar', 'shahbagh', 'dhakauniv', 'secretariat', 'motijheel']) {
      expect(content).toContain(`${st}: {`);
    }
  });

  test('2. Phase 2.2–2.5 features present (Three.js 3D, localStorage, Custom Pitch, AI Concierge)', () => {
    expect(content).toContain('three.min.js');
    expect(content).toContain('build3dModelGroup');
    expect(content).toContain('ar-3d-canvas');
    expect(content).toContain('localStorage.setItem(STORAGE_KEY');
    expect(content).toContain('applyCustomPitch');
    expect(content).toContain('generateAiPitch');
    expect(content).toContain('askAiConcierge');
    expect(content).toContain('generateAiInsights');
  });

  test('3. Stateless AI API routes respond cleanly without any database', async () => {
    const app = express();
    app.use('/api/metro-qr/ai', express.json(), metroQrAiRouter);

    const pitchRes = await request(app)
      .post('/api/metro-qr/ai/pitch')
      .send({ brandName: 'Aarong', industry: 'Fashion & Lifestyle' });
    expect(pitchRes.status).toBe(200);
    expect(pitchRes.body.ok).toBe(true);
    expect(pitchRes.body.data.brandName).toBe('Aarong');

    const concRes = await request(app)
      .post('/api/metro-qr/ai/concierge')
      .send({ question: 'How far from Farmgate exit?', brand: 'Grameenphone', station: 'Farmgate', lang: 'en' });
    expect(concRes.status).toBe(200);
    expect(concRes.body.ok).toBe(true);
    expect(typeof concRes.body.reply).toBe('string');

    const insRes = await request(app)
      .post('/api/metro-qr/ai/insights')
      .send({ brand: 'bKash', station: 'Motijheel', taps: 400, claims: 110, lang: 'en' });
    expect(insRes.status).toBe(200);
    expect(insRes.body.ok).toBe(true);
    expect(typeof insRes.body.insights).toBe('string');
  });
});

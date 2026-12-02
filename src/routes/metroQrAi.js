/**
 * src/routes/metroQrAi.js
 * Stateless Gemini AI endpoints for Dhaka Metro QR Prototype (Zero Database).
 * Uses @google/genai when GEMINI_API_KEY is configured, with deterministic fallbacks.
 */
const express = require('express');
const rateLimit = require('express-rate-limit');
const { GoogleGenAI } = require('@google/genai');

const router = express.Router();

const aiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: { ok: false, error: 'Too many AI requests, please wait a minute.' }
});

router.use(aiLimiter);

function getClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  try {
    return new GoogleGenAI({ apiKey });
  } catch (e) {
    return null;
  }
}

router.post('/pitch', async (req, res) => {
  const brandName = String(req.body?.brandName || 'Walton').trim().slice(0, 60);
  const industry = String(req.body?.industry || 'Consumer Electronics').trim().slice(0, 60);

  const fallback = {
    brandName,
    industry,
    accentColor: '#006a4e',
    offerHeadline: '৳৫০০ ইনস্ট্যান্ট মেট্রো ছাড়',
    productName: `${brandName} Signature Edition`,
    productPrice: '৳14,500',
    source: 'fallback'
  };

  const ai = getClient();
  if (!ai) return res.json({ ok: true, data: fallback });

  try {
    const prompt = `You are a Dhaka Metro Line-6 interactive media strategist. Generate a concise localized Bangla/English campaign pitch JSON for brand "${brandName}" in industry "${industry}".
Return ONLY valid JSON with keys:
{
  "accentColor": "#hex6",
  "offerHeadline": "short punchy Bangla offer headline under 28 chars",
  "productName": "flagship product name under 32 chars",
  "productPrice": "BDT price like ৳8,500"
}`;
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt
    });
    const text = (response.text || '').replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    const parsed = JSON.parse(text);
    return res.json({
      ok: true,
      data: {
        brandName,
        industry,
        accentColor: /^#[0-9a-fA-F]{6}$/.test(parsed.accentColor) ? parsed.accentColor : fallback.accentColor,
        offerHeadline: String(parsed.offerHeadline || fallback.offerHeadline).slice(0, 48),
        productName: String(parsed.productName || fallback.productName).slice(0, 48),
        productPrice: String(parsed.productPrice || fallback.productPrice).slice(0, 24),
        source: 'gemini-2.5-flash'
      }
    });
  } catch (err) {
    return res.json({ ok: true, data: fallback });
  }
});

router.post('/concierge', async (req, res) => {
  const question = String(req.body?.question || '').trim().slice(0, 300);
  const brand = String(req.body?.brand || 'Grameenphone').trim().slice(0, 60);
  const station = String(req.body?.station || 'Farmgate').trim().slice(0, 60);
  const lang = req.body?.lang === 'en' ? 'en' : 'bn';
  const offer = String(req.body?.offer || '').trim().slice(0, 120);
  const product = String(req.body?.product || '').trim().slice(0, 120);

  if (!question) {
    return res.status(400).json({ ok: false, error: 'Question is required.' });
  }

  const fallbackReply = lang === 'en'
    ? `${station} Metro Station: Visit the ${brand} Experience Point right outside the main exit (3–4 min walk). Active demo offer: ${offer || 'Station Pass'}${product ? ` · Featured: ${product}` : ''}.`
    : `${station} মেট্রো স্টেশনের মূল এক্সিট দিয়ে বের হয়েই ${brand} বুথ/আউটলেট পাবেন (৩–৪ মিনিট হাঁটা)। বর্তমান ডেমো অফার: ${offer || 'স্টেশন পাস'}${product ? ` · ফিচার্ড: ${product}` : ''}।`;

  const ai = getClient();
  if (!ai) return res.json({ ok: true, reply: fallbackReply, source: 'fallback' });

  try {
    const prompt = `You are a helpful Dhaka Metro Line-6 station assistant for "${brand}" at "${station}" station.
Context: Offer="${offer}", Featured Product="${product}".
Answer the commuter's question in 2 concise sentences in ${lang === 'en' ? 'English' : 'natural Bangladeshi Bangla'}. Do not invent fake phone numbers.
Question: "${question}"`;
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt
    });
    const reply = (response.text || '').trim();
    return res.json({ ok: true, reply: reply || fallbackReply, source: 'gemini-2.5-flash' });
  } catch (err) {
    return res.json({ ok: true, reply: fallbackReply, source: 'fallback' });
  }
});

router.post('/insights', async (req, res) => {
  const brand = String(req.body?.brand || 'Grameenphone').trim().slice(0, 60);
  const station = String(req.body?.station || 'Farmgate').trim().slice(0, 60);
  const taps = Number(req.body?.taps || 342);
  const claims = Number(req.body?.claims || 89);
  const conv = taps > 0 ? ((claims / taps) * 100).toFixed(1) : '26.0';
  const lang = req.body?.lang === 'en' ? 'en' : 'bn';

  const fallback = lang === 'en'
    ? `• ${station} & Motijheel lead commuter scan density (${conv}% engagement-to-lead rate).\n• Morning (8–10 AM) and Evening (5–8 PM) rush hours drive 70% of ${brand} QR activations.\n• Recommendation: Double screen-door QR placements at ${station} with instant pass + 3D preview.`
    : `• ${station} ও মতিঝিল স্টেশনে যাত্রী স্ক্যানের হার সবচেয়ে বেশি (${conv}% কনভার্সন)।\n• সকাল ৮–১০টা ও বিকাল ৫–৮টার পিক আওয়ারে ${brand}-এর ৭০% QR অ্যাক্টিভেশন হচ্ছে।\n• পরামর্শ: ${station} এক্সিটে ইনস্ট্যান্ট পাস ও 3D শোরুম QR প্লেসমেন্ট দ্বিগুণ করুন।`;

  const ai = getClient();
  if (!ai) return res.json({ ok: true, insights: fallback, source: 'fallback' });

  try {
    const prompt = `You are an OOH & digital media analyst for Dhaka Metro MRT Line-6.
Campaign: "${brand}", Focus Station: "${station}", Total Engagements: ${taps}, Claims/Leads: ${claims} (${conv}%).
Write exactly 3 short bullet points (using •) in ${lang === 'en' ? 'English' : 'Bangla'} summarizing performance and next-step media allocation.`;
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt
    });
    const insights = (response.text || '').trim();
    return res.json({ ok: true, insights: insights || fallback, source: 'gemini-2.5-flash' });
  } catch (err) {
    return res.json({ ok: true, insights: fallback, source: 'fallback' });
  }
});

module.exports = router;

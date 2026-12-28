// 광고 유입 접속 기록: 네이버 광고(NaPm 등) 파라미터가 있는 방문만 구글 폼에 기록한다.
// 실패해도 사이트에는 영향이 없도록 항상 204를 반환한다.
const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSdyNyTYRMGPJPQR2Oendub-7Vj6edA2XCctvwoWIkcorbbOTQ/formResponse';

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    if (req.method === 'POST') {
      let b = req.body;
      if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } }
      b = b || {};
      const q = String(b.q || '').slice(0, 600);
      if (/(^|[?&])(NaPm|n_media|n_ad|n_keyword)=/i.test(q)) {
        const ip = String(req.headers['x-forwarded-for'] || req.headers['x-real-ip'] || '').split(',')[0].trim();
        const kst = new Date(Date.now() + 9 * 3600 * 1000).toISOString().replace('T', ' ').slice(0, 19);
        const body = new URLSearchParams({
          'entry.1669485500': kst,
          'entry.1744428444': ip,
          'entry.2125212923': String(b.p || '').slice(0, 200),
          'entry.1376255630': q,
          'entry.212456716': String(b.ua || '').slice(0, 300),
          'entry.945798378': String(b.r || '').slice(0, 300)
        });
        await fetch(FORM, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body });
      }
    }
  } catch (e) {}
  res.statusCode = 204;
  res.end();
};

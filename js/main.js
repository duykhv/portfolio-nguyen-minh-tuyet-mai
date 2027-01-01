const $ = (q, g = document) => g.querySelector(q), $$ = (q, g = document) => [...g.querySelectorAll(q)], html = document.documentElement;
const kep = (x, a, b) => Math.min(b, Math.max(a, x)), chuot = matchMedia('(hover:hover) and (pointer:fine)').matches;
setTimeout(() => { html.classList.remove('mo'); $('#mo-dau')?.remove(); }, html.classList.contains('mo') ? MO_DAU : 0);
/* cuộn: một lần tính cho mỗi khung hình */
const viecCuon = []; let choCuon = 0; const chayCuon = () => { choCuon = 0; const y = scrollY, h = innerHeight; viecCuon.forEach(f => f(y, h)); };
const khiCuon = f => { viecCuon.push(f); f(scrollY, innerHeight); };
addEventListener('scroll', () => { choCuon ||= requestAnimationFrame(chayCuon); }, { passive: true }); addEventListener('resize', chayCuon);
/* .song: đang thấy, .da: đã hiện một lần */
const qSong = new IntersectionObserver(E => E.forEach(e => e.target.classList.toggle('song', e.isIntersecting)), { rootMargin: '8% 0px' });
const qDa = new IntersectionObserver(E => E.forEach(e => { if (e.isIntersecting) { e.target.classList.add('da'); qDa.unobserve(e.target); } }), { rootMargin: '0px 0px -18% 0px' });
$$('.vung').forEach(v => { qSong.observe(v); qDa.observe(v); });
/* thẻ nghiêng theo chuột */
if (chuot) $$('[data-nghieng]').forEach(t => { const m = +t.dataset.nghieng || 8; t.onpointermove = e => { const r = t.getBoundingClientRect(); t.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * m + 'deg'); t.style.setProperty('--rx', (.5 - (e.clientY - r.top) / r.height) * m + 'deg'); }; t.onpointerleave = () => { t.style.setProperty('--ry', '0deg'); t.style.setProperty('--rx', '0deg'); }; });
/* đọc báo cáo */
const hop = $('#hop'), kho = $('#hopTrang'), xem = $('#xem'); let nho;
const moBai = (n, tr = 1) => { const [ten, so] = BAI[n - 1]; $('#hopTen').textContent = `Bài ${n}. ${ten}`; const p = $('#hopPdf'); p.href = `assets/pdf/bai-${n}.pdf`; p.download = `${TEP}-bai-${n}.pdf`;
  kho.innerHTML = Array.from({ length: so }, (_, i) => `<img src="assets/trang/b${n}-${i + 1}.webp" alt="Bài ${n}, trang ${i + 1}" loading="${i < 2 || i === tr - 1 ? 'eager' : 'lazy'}" width="1240" height="1754">`).join('');
  $$('.hop-bai button').forEach(b => +b.dataset.bai === n ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
  if (!hop.open) hop.showModal(); html.style.overflow = 'hidden'; kho.scrollTop = 0; if (tr > 1) requestAnimationFrame(() => { kho.scrollTop = kho.children[tr - 1].offsetTop - kho.offsetTop - 8; }); };
document.addEventListener('click', e => { const b = e.target.closest('[data-bai]'), a = e.target.closest('[data-anh]'); if (b) { if (!hop.open) nho = b; moBai(+b.dataset.bai, +b.dataset.trang || 1); } else if (a) { nho = a; $('img', xem).src = a.dataset.anh; $('img', xem).alt = $('img', a)?.alt || ''; xem.showModal(); html.style.overflow = 'hidden'; } });
[hop, xem].forEach(d => { d.addEventListener('click', e => { if (e.target === d) d.close(); }); d.onclose = () => { html.style.overflow = ''; nho?.focus({ preventScroll: true }); }; });
$('#hopDong').onclick = () => hop.close(); $('#xemDong').onclick = () => xem.close();
if (html.classList.contains('mo')) html.classList.add('co-mo');
{ let c = scrollY; khiCuon(y => { html.classList.toggle('cuon-roi', y > 60); if (Math.abs(y - c) > 6) { html.classList.toggle('an-nav', y > c && y > 200); c = y; } }); }
/* lớp rừng đầu trang trôi theo cuộn và chuột */
{ const dau = $('#dau'), L = $$('.lop', dau).map(e => [e, +e.dataset.sau]); let y0 = 0, mx = 0, cho = 0; const ve = () => { cho = 0; if (y0 < innerHeight) L.forEach(([e, k]) => { e.style.transform = `translate3d(${(-mx * k * 90).toFixed(1)}px,${(y0 * k).toFixed(1)}px,0)`; }); };
  khiCuon(y => { y0 = y; ve(); }); if (chuot) dau.addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; cho ||= requestAnimationFrame(ve); }); }
/* cảnh vẽ trôi nhẹ */
{ const C = $$('.canh'); khiCuon((y, h) => { if (innerWidth > 980) C.forEach(c => { const r = c.parentNode.getBoundingClientRect(); if (r.bottom > -100 && r.top < h + 100) c.style.transform = `translate3d(0,${((r.top + r.height / 2 - h / 2) * -.07).toFixed(1)}px,0)`; }); }); }
/* cáo đưa thư đi theo sáu chặng */
{ const d = $('#duong-cao'), cao = $('.cao', d), I = $$('li', d), B = $$('.bai'); I.forEach((l, i) => l.style.setProperty('--k', i)); let x = 0, dich = 0, ch = 0, huong = 1;
  const ve = () => { const dx = dich - x; x += dx * .09; if (Math.abs(dx) > .0006) { if (Math.abs(dx) > .004) huong = dx > 0 ? 1 : -1; d.classList.add('di'); ch = requestAnimationFrame(ve); } else { x = dich; ch = 0; d.classList.remove('di'); }
    cao.style.transform = `translate3d(${(x * innerWidth * .84).toFixed(1)}px,0,0) scaleX(${-huong * cao.dataset.h})`; };
  cao.dataset.h = -1;
  khiCuon((y, h) => { const R = B.map(b => b.getBoundingClientRect()), t = R.map(r => r.top + r.height / 2 - h / 2); d.classList.toggle('hien', R[0].top < h * .55 && R[5].bottom > h * .75);
    let v = 0; for (let i = 0; i < 5; i++) v += kep(-t[i] / (t[i + 1] - t[i]), 0, 1); dich = v / 5; I.forEach((l, i) => l.classList.toggle('qua', v > i - .2)); ch ||= requestAnimationFrame(ve); }); }
/* ánh đèn theo chuột */
if (chuot) { const k = $('#tong-ket'); k.addEventListener('pointermove', e => { const r = k.getBoundingClientRect(); k.style.setProperty('--mx', e.clientX - r.left + 'px'); k.style.setProperty('--my', e.clientY - r.top + 'px'); }); }
/* bắt đom đóm */
{ const san = $('#san'), lo = $('#trong'), loi = $('#loi'); let n = 0; $$('.dd').forEach(b => b.onclick = () => { const a = b.getBoundingClientRect(), z = lo.getBoundingClientRect(); b.style.transform = `translate(${z.left + z.width / 2 - a.left - a.width / 2}px,${z.top + z.height / 2 - a.top - a.height / 2}px) scale(.6)`; b.classList.add('vao'); b.disabled = true; n++;
  setTimeout(() => { const i = document.createElement('i'); i.style.cssText = `--x:${12 + n * 29 % 74};--y:${10 + n * 41 % 74}`; lo.append(i); }, 620); loi.textContent = n < 6 ? `Trong lọ đã có ${n} ánh sáng.` : 'Đủ sáu ánh sáng rồi, đường về sáng hẳn lên.'; if (n === 6) setTimeout(() => san.classList.add('du'), 700); }); }

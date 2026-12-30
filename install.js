/* Hướng dẫn thêm demo vào màn hình chính. Nội dung và cách hiện theo demo PVConnect, giao diện theo demo BIZ (styles.css).
   Điện thoại, mở bằng địa chỉ web riêng: tự hiện đúng hướng dẫn cho máy đang dùng. Trong khung Claude: chỉ hiện khi bấm nút.
   Xem thử trên máy tính: thêm ?guide=ios | ios-other | android | android-other vào đường dẫn. */
(() => {
  const ua = navigator.userAgent || '';
  const q = new URLSearchParams(location.search).get('guide');
  const mm = v => matchMedia(`(display-mode: ${v})`).matches;
  const standalone = navigator.standalone === true || mm('standalone') || mm('fullscreen');
  const isIOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/.test(ua);
  const inApp = /FBAN|FBAV|FB_IAB|Instagram|Line\/|Zalo|Messenger|MicroMessenger|TikTok|musical_ly|Telegram|LinkedInApp|Snapchat/i.test(ua);
  const safari = isIOS && !inApp && !/CriOS|FxiOS|EdgiOS|OPiOS|GSA\/|YaBrowser|DuckDuckGo/.test(ua);
  const chrome = isAndroid && !inApp && /Chrome\/\d+/.test(ua) && !/; wv\)|SamsungBrowser|EdgA|OPR\/|Firefox|MiuiBrowser|coc_coc|CocCoc|UCBrowser|HuaweiBrowser|HeyTapBrowser|YaBrowser/.test(ua);
  const detected = isIOS ? (safari ? 'ios' : 'ios-other') : isAndroid ? (chrome ? 'android' : 'android-other') : '';
  /* Mở từ màn hình chính iPhone: iOS vẽ nội dung dưới thanh trạng thái, nhưng nhiều bản iOS lại báo vùng xem thấp hơn màn hình
     đúng bằng thanh trạng thái, để hở một dải ở đáy mà nội dung không vẽ tới được (bugs.webkit.org 313800).
     Có bản iOS lại vẽ tới tận đáy mà innerHeight vẫn báo thấp, nên phải đo khung thật sự được vẽ, không tin innerHeight.
     Dải đó chỉ nhận màu nền trang, nên lấy màu ở mép dưới của màn đang hiện để tô cho liền, và bỏ khoảng đệm thanh Home vì dải đã thay chỗ. */
  if (navigator.standalone === true) {
    const r = document.documentElement, thu = document.createElement('i'), khung = document.createElement('i');
    thu.style.cssText = 'position:fixed;top:0;height:env(safe-area-inset-top,0px);visibility:hidden';
    khung.style.cssText = 'position:fixed;top:0;bottom:0;left:0;width:0;visibility:hidden;pointer-events:none';
    document.body.append(thu, khung);
    const day = () => Math.max(khung.getBoundingClientRect().bottom, innerHeight);
    const doc = c => { const m = (c || '').match(/[\d.]+/g); return m ? [+m[0], +m[1], +m[2], m[3] === undefined ? 1 : +m[3]] : null; };
    const mauDay = () => {
      const lop = [];
      for (const e of document.elementsFromPoint(12, day() - 1)) {
        if (e === r || e === document.body || e.closest('#backdrop')) continue;
        const k = getComputedStyle(e), g = k.backgroundImage.includes('gradient') && k.backgroundImage.match(/rgba?\([^)]*\)/g);
        const m = doc(g ? g[g.length - 1] : k.backgroundColor);
        let mo = 1; for (let x = e; x && x !== document.body; x = x.parentElement) mo *= +getComputedStyle(x).opacity;
        if (m && m[3] * mo > .01) { lop.push([m[0], m[1], m[2], m[3] * mo]); if (m[3] * mo > .99) break; }
      }
      return lop.reduceRight((n, m) => n.map((v, i) => Math.round(m[i] * m[3] + v * (1 - m[3]))), [251, 250, 247]);
    };
    let ho = false, cu = '';
    const to = () => { if (!ho || document.hidden) return; const m = `rgb(${mauDay()})`; if (m !== cu) { r.style.backgroundColor = cu = m; r.style.setProperty('--day', m); } };
    const dat = () => {
      const dung = matchMedia('(orientation: portrait)').matches, tren = thu.offsetHeight;
      ho = dung && tren > 20 && screen.height - day() > 20;
      r.classList.toggle('ios-ho', ho); if (!ho) r.style.backgroundColor = cu = '';
      to();
    };
    dat(); addEventListener('resize', dat); addEventListener('pageshow', dat); setTimeout(dat, 400); setInterval(to, 80);
    /* iOS trả lại phần đáy sau khi mở mà không báo sự kiện nào, nên phải đo lại */
    setInterval(() => document.hidden || dat(), 500);
  }
  let framed = true; try { framed = window.top !== window.self; } catch { /* bị chặn nghĩa là đang nằm trong khung */ }
  const link = framed ? 'https://claude.ai/artifact/4ZH6zn5c2Ktu1y8tvi23ER' : location.origin + location.pathname;
  const SKIP = 'biz-guide-skip';

  let deferred = null, box = null, back = null;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; offerInstall(); });
  addEventListener('appinstalled', () => { if (box) box.querySelector('.gd-body').innerHTML = `<div class="gd-ok">${svg('<circle cx="12" cy="12" r="10"/><path d="m7.5 12.5 3 3 6-6.5"/>')}<b>Đã cài xong</b><p>Mở Demo BIZ từ màn hình chính để xem toàn màn hình.</p></div>`; });

  const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const IC = {
    menu: svg('<path d="M4 7h16M4 12h16M4 17h10"/>'),
    share: svg('<path d="M12 3v12M8 7l4-4 4 4M7 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-2"/>'),
    more: svg('<path d="m6 9 6 6 6-6"/>'),
    plus: svg('<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/>'),
    kebab: svg('<path class="dot" d="M12 5v.01M12 12v.01M12 19v.01"/>')
  };
  const key = (ic, t, name) => `<span class="gd-k"${t ? '' : ` role="img" aria-label="${name}"`}>${ic}${t || ''}</span>`;
  const steps = l => `<ol>${l.map(t => `<li><div>${t}</div></li>`).join('')}</ol>`;

  function build(m) {
    if (m === 'ios') return ['Xem demo toàn màn hình', steps([
      `Chạm ${key(IC.menu, '', 'nút menu')}, chọn ${key(IC.share, 'Chia sẻ')}`,
      `Chạm ${key(IC.more, 'Xem thêm')}`,
      `Chạm ${key(IC.plus, 'Thêm vào MH chính')} rồi <b>Thêm</b>.`])];
    if (m === 'android') return ['Xem demo toàn màn hình', `<button type="button" class="gd-cta" data-gd="install" hidden>Cài Demo BIZ</button>` + steps([
      `Chạm ${key(IC.kebab, '', 'nút ba chấm')} ở góc trên bên phải.`,
      `Chọn ${key(IC.plus, 'Thêm vào màn hình chính')}`,
      'Chạm <b>Cài đặt</b>.'])];
    const app = m === 'ios-other' ? 'Safari' : 'Chrome';
    const intent = `intent://${location.host}${location.pathname}${location.search}#Intent;scheme=https;package=com.android.chrome;end`;
    return [`Mở bằng ${app} để xem tốt nhất`, (app === 'Chrome' && !framed ? `<a class="gd-cta" href="${intent}">Mở bằng Chrome</a>` : '') + steps([
      '<button type="button" class="gd-copy" data-gd="copy">Sao chép link</button>',
      `Mở <b>${app}</b>, dán link vào ô địa chỉ.`,
      'Làm theo hướng dẫn hiện ra.'])];
  }
  function offerInstall() {
    const b = box && box.querySelector('[data-gd=install]');
    if (!b || box.classList.contains('mid')) return;
    b.hidden = !deferred; b.nextElementSibling.hidden = !!deferred;
  }
  function close(remember) {
    if (remember) try { localStorage.setItem(SKIP, Date.now() + 12 * 3600e3); } catch { /* bỏ qua */ }
    box?.remove(); box = null; back?.focus?.();
  }
  function show(m) {
    if (box) return;
    const pick = m === 'pick', kind = pick ? 'ios' : m, [title, body] = build(kind);
    back = document.activeElement;
    box = document.createElement('div'); box.id = 'guide';
    box.className = pick ? 'mid' : kind === 'android' && !framed ? 'top' : '';
    box.innerHTML = `<div class="gd" role="dialog" aria-modal="true" aria-labelledby="gd-t" tabindex="-1">
      <header><img src="assets/icon-biz6-180.png" width="48" height="48" alt=""><h2 id="gd-t">${title}</h2></header>
      ${pick ? '<div class="gd-seg"><button type="button" data-gd="ios" aria-pressed="true">iPhone</button><button type="button" data-gd="android" aria-pressed="false">Android</button></div>' : ''}
      <div class="gd-body">${body}</div>
      ${framed ? '<p class="gd-note">Bản đang mở trong Claude chưa cài được. Cách này dùng khi demo có địa chỉ web riêng.</p>' : ''}
      <button type="button" class="gd-skip" data-gd="skip">${pick || framed ? 'Đóng' : 'Để sau, xem trên trình duyệt'}</button></div>
      ${!framed && (m === 'ios' || m === 'android') ? `<i class="gd-arrow ar-${m}" aria-hidden="true">${IC.more}</i>` : ''}`;
    document.body.append(box); offerInstall(); box.firstElementChild.focus();
    box.addEventListener('click', async e => {
      if (e.target === box) return close();
      const b = e.target.closest('[data-gd]'), a = b?.dataset.gd;
      if (a === 'skip') close(true);
      if (a === 'ios' || a === 'android') {
        box.querySelectorAll('.gd-seg button').forEach(x => x.setAttribute('aria-pressed', x === b));
        box.querySelector('.gd-body').innerHTML = build(a)[1];
      }
      if (a === 'install' && deferred) { deferred.prompt(); await deferred.userChoice; deferred = null; if (box) offerInstall(); }
      if (a === 'copy') try { await navigator.clipboard.writeText(link); b.textContent = 'Đã sao chép'; }
        catch { b.outerHTML = `<input class="gd-link" readonly value="${link}" aria-label="Đường dẫn demo">`; box.querySelector('.gd-link').select(); }
    });
  }
  addEventListener('keydown', e => {
    if (!box) return;
    e.stopImmediatePropagation();
    if (e.key === 'Escape') return close();
    if (e.key !== 'Tab') return;
    const f = [...box.querySelectorAll('button,a,input')].filter(x => !x.hidden), i = f.indexOf(document.activeElement);
    e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
  }, true);

  window.bizGuide = { standalone, show: () => show(detected || 'pick') };
  let skip = false; try { skip = Date.now() < +localStorage.getItem(SKIP); } catch { /* bỏ qua */ }
  if (q) show(q); else if (detected && !standalone && !framed && !skip) show(detected);
})();

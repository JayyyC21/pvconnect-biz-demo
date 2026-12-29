/* Bộ máy demo PVConnect BIZ. Màn hình vẽ theo trạng thái S, nội dung nằm ở data.js. */
(() => {
  'use strict';
  const $ = (q, r = document) => r.querySelector(q);
  let flowId = 'thue', F = FLOWS.thue, N = F.steps.length;
  let vai = 'lap'; // vai đang cầm điện thoại, xem VAI trong data.js
  const TU_DO = 'mtk-ho-so'; // Xem tự do bắt đầu ở màn đăng nhập
  const setFlow = id => { flowId = id; F = FLOWS[id]; N = F.steps.length; vai = F.vai || 'lap'; };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const isPhone = () => matchMedia('(max-width: 767px)').matches;
  const framed = (() => { try { return window.self !== window.top; } catch { return true; } })();
  const money = n => n.toLocaleString('en-US');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- Trạng thái ---------- */
  const LOC0 = { tk: '', tu: '', den: '', st: '', sd: '' };
  const blank = () => ({ screen: 'home', sheet: null, modal: null, target: 'JF24686222', tab: 0, picked: [], ky: {}, q: '', acc: 0, accTmp: 0, kyType: null, kyVal: '', created: false, order: null, lenh: null, lydo: '', o: O_DAU(), otp: null, misa: null, cam: null, tai: 0, kind: 'noidia', found: false, gd: null, chon: [], fmt: 'thuong', tuMan: null, loc: { ...LOC0 }, locTmp: { ...LOC0 } });
  let S = blank(), mode = null, step = 0, sub = 0, busy = false, hist = [], xong = null, daKet = false;
  /* chiDan: đang làm sáng bước tiếp. cho: đang ở chỗ chưa chọn luồng con. Cả hai tắt nghĩa là người xem tự thao tác */
  let chiDan = true, cho = false;
  /* sang: chỉ làm sáng nút khi người xem đã chọn đi theo một luồng. Bấm trực tiếp thì không sáng gì */
  let sang = false;
  const datSang = v => { sang = v; document.body.classList.toggle('sang', v); };
  const dan = () => mode === 'flow' && chiDan;

  let timers = [], run = 0;
  const after = (ms, fn) => { const r = run; timers.push(setTimeout(() => r === run && fn(), ms)); };
  const dongKet = () => { const e = $('#end-layer'); if (e) e.innerHTML = ''; };
  const stopTimers = () => { run++; timers.forEach(clearTimeout); timers = []; busy = false; dongKet(); };

  /* Kho lệnh dùng chung cho hai vai. Lệnh kế toán vừa tạo (moi) hiện ngay ở máy người duyệt, và ngược lại */
  let kho = khoMoi();
  const timLenh = id => kho.lenh.find(l => l.id === id);
  const dangCho = () => kho.lenh.filter(l => l.moi && l.tt === 'cho').flatMap(l => l.khoan);
  const daDuyet = () => kho.lenh.filter(l => l.moi && l.tt === 'duyet');
  const dsNop = () => { const x = daDuyet().flatMap(l => l.khoan); return K().ds.filter(k => !x.includes(k.ma)); };
  const chungTu = () => [...daDuyet().map(l => ({ id: l.id, nhom: 'Hôm nay', ngay: '20/05/2026', ten: TEN_LOAI[l.kind], khoan: l.khoan, tk: l.acc })), ...CHUNG_TU];
  /* Lệnh sẽ được dẫn cho người duyệt: ưu tiên lệnh kế toán vừa tạo */
  const chonXet = () => { const c = kho.lenh.filter(l => l.tt === 'cho'); kho.xet = (c.find(l => l.moi) || c[0] || kho.lenh.find(l => l.mau)).id; };

  const TAT_CA = [...KHOAN_NOP, ...KHOAN_XE, ...KHOAN_DAT, ...KHOAN_DA_NOP, ...KHOAN_MAU];
  const item = ma => TAT_CA.find(k => k.ma === ma);
  const loaiOf = k => k.loai || 'noidia', K = () => NHOM_THUE[S.kind];
  const kyOf = k => S.ky[k.ma] || (S.lenh && timLenh(S.lenh)?.ky?.[k.ma]) || k.ky;
  const chosen = () => S.picked.map(item);
  const total = () => chosen().reduce((a, k) => a + k.no, 0);
  const short = () => total() > TAI_KHOAN[S.acc].du;
  const canGo = () => S.picked.length > 0 && chosen().every(kyOf) && !short();

  /* ---------- Mảnh giao diện ---------- */
  const I = {
    back: '<svg viewBox="0 0 20 20"><path d="M12.5 3.5 6 10l6.5 6.5"/></svg>',
    close: '<svg viewBox="0 0 20 20"><path d="m4.5 4.5 11 11m0-11-11 11"/></svg>',
    right: '<svg viewBox="0 0 20 20"><path d="M7.5 4.5 13 10l-5.5 5.5"/></svg>',
    search: '<svg viewBox="0 0 24 24"><circle cx="11.5" cy="11.5" r="8.5"/><path d="m18 18 3 3"/></svg>',
    home: '<svg viewBox="0 0 24 24"><path d="M4.5 10.2 10.7 4.6a2 2 0 0 1 2.6 0l6.2 5.6c.4.4.6.9.6 1.4v6.4a2.6 2.6 0 0 1-2.6 2.6h-11A2.6 2.6 0 0 1 3.900 18v-6.400c0-.5.2-1 .6-1.400ZM9.500 15.800h5"/></svg>',
    down: '<svg viewBox="0 0 24 24"><path d="M12 3.500v11m-4.500-4.200 4.500 4.400 4.500-4.400M3 16.500c.3 2.400 1.500 3.500 4 3.500h10c2.500 0 3.700-1.100 4-3.500"/></svg>',
    info: '<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="8"/><path d="M10 9.300v4.200M10 6.400v.1"/></svg>',
    loc: '<svg class="f" viewBox="0 0 20 20"><path d="M9.150 18.334c-.385 0-.762-.094-1.115-.282-.706-.383-1.131-1.080-1.131-1.862v-4.147c0-.392-.265-.978-.514-1.276L3.390 7.669C2.885 7.176 2.500 6.331 2.500 5.697v-1.800c0-1.252.970-2.230 2.206-2.230h10.588c1.219 0 2.206.962 2.206 2.152v1.721c0 .822-.505 1.753-.979 2.215l-3.473 2.997c-.337.274-.601.876-.601 1.361v3.365c0 .696-.450 1.502-1.011 1.831l-1.107.696c-.361.219-.770.329-1.179.329ZM4.706 2.841c-.562 0-1.003.461-1.003 1.056v1.800c0 .289.241.853.546 1.150l3.056 3.138c.409.493.810 1.314.810 2.050v4.147c0 .509.361.759.513.837.337.180.746.180 1.059-.008l1.115-.696c.225-.133.449-.556.449-.837v-3.365c0-.837.417-1.760 1.019-2.253l3.433-2.966c.273-.266.602-.900.602-1.361V3.819c0-.540-.449-.978-1.003-.978H4.706Z"/><path d="M8.333 5.209h3.334a.625.625 0 0 1 0 1.250H8.333a.625.625 0 0 1 0-1.250Z"/></svg>',
    lich: '<img src="assets/lich.svg" width="20" height="20" alt="">',
    chep: '<img src="assets/chep.svg" width="20" height="20" alt="">',
    xong: '<svg class="f" viewBox="0 0 24 24"><path fill="#6BB61F" d="M15.993 10.222 11.375 14.840a.748.748 0 0 1-1.061 0L8.005 12.531a.750.750 0 0 1 1.060-1.061l1.780 1.779 4.087-4.088a.750.750 0 0 1 1.061 1.061ZM12 2.500a9.500 9.500 0 1 0 0 19 9.500 9.500 0 0 0 0-19Z"/></svg>',
    warn: '<svg viewBox="0 0 32 28"><path d="M13.500 2.500a2.900 2.900 0 0 1 5 0l11.300 20a2.900 2.900 0 0 1-2.500 4.300H4.700a2.900 2.900 0 0 1-2.500-4.300z" fill="#f79431" stroke="none"/><path d="M16 10v7M16 21.500v.1" stroke="#fff" stroke-width="2.400" stroke-linecap="round"/></svg>'
  };
  const pic = (n, w) => `<img src="assets/${n}.png" width="${w}" height="${w}" alt="">`;
  const btn = (act, cls, html, extra = '') => `<button type="button" data-act="${act}" class="${cls}" ${extra}>${html}</button>`;
  const NA = 'na'; // nút ngoài phạm vi bản đầu
  const field = ([l, v]) => `<div class="field"><span>${l}</span>${[].concat(v).map(x => `<b>${esc(x)}</b>`).join('')}</div>`;
  const block = (t, rows) => `<h3 class="sec">${t}</h3><div class="box">${rows.map(field).join('')}</div>`;
  const head = t => `<div class="head">${btn('back', 'ic', I.back, 'aria-label="Quay lại"')}</div><h1>${t}</h1>`;
  const option = (act, icon, t, d, round) => btn(act, 'opt' + (round ? ' round' : ''), `<i>${icon}</i><span><b>${t}</b><small>${d}</small></span>`);
  const shortcuts = list => `<div class="grid">${list.map(([i, t, a]) => btn(a || NA, 'sc', pic(i, 28) + `<span>${t}</span>`)).join('')}</div>`;
  const nav = on => `<nav class="nav"><div class="nav-bg"><i></i><svg viewBox="0 0 95 98" preserveAspectRatio="xMidYMin slice"><path d="M0 0h1c5 0 7 4 8 9a40 40 0 0 0 77 0c1-5 3-9 8-9h1v98H0z"/></svg><i></i></div>
    ${btn('nav-home', on === 0 ? 'on' : '', pic(on === 0 ? 'nav-home-on' : 'nav-home', 24) + 'Trang chủ')}
    ${btn('nav-dv', on === 1 ? 'on' : '', pic(on === 1 ? 'nav-dv-on' : 'nav-dv', 24) + 'Dịch vụ')}
    <span></span>${btn(NA, '', pic('nav-tk', 24) + 'Tài khoản')}${btn(NA, '', pic('nav-cd', 24) + 'Cài đặt')}
    ${btn(NA, 'qr', pic('qr-giua', 30), 'aria-label="Quét QR"')}</nav>`;
  const khoanGon = k => `<div class="box mini"><div class="field"><span>Mã định danh khoản nộp</span><b>${k.ma}</b></div><hr><div class="field"><span>Dư nợ cuối kỳ</span><b>${money(k.no)} VND</b></div></div>`;
  const nguoiNop = acc => [['Số tài khoản', TAI_KHOAN[acc].so], ['Tên tài khoản', CONG_TY.ten], ['Mã số thuế', CONG_TY.mst], ['Địa chỉ', CONG_TY.diaChi]];

  /* ---------- Các màn ---------- */
  const order = () => S.order || { id: 'FT' + GIAO_DICH.ma, items: S.picked.slice(), acc: S.acc, total: total() };
  const noiDungThue = ds => { const l = (ds || order().items).map(item); return [['Loại thuế', NHOM_THUE[loaiOf(l[0])].loaiThue], ['Nội dung', l.map(k => noiDungKhoan(k.ma, kyOf(k), k.no, loaiOf(k)))]]; };
  /* Banner Trang chủ: bốn ảnh trên Figma "Homepage", vuốt ngang, hết ảnh cuối thì quay lại ảnh đầu và ngược lại */
  const BN = { home: 0, 'c-home': 1, 'o-login': 0 };
  const banner = m => `<div class="hero" data-bn="${m}"><div class="ray" style="transform:translateX(${-(BN[m] + 1) * 100}%)">${[4, 1, 2, 3, 4, 1].map(i => `<i style="background-image:url(assets/banner-${i}.jpg)"></i>`).join('')}</div></div>`;
  const chamBn = m => `<div class="dots" aria-hidden="true">${[0, 1, 2, 3].map(i => `<i${i === BN[m] ? ' class="on"' : ''}></i>`).join('')}</div>`;
  const SCREENS = {
    home: () => `<div class="scroll home">${banner('home')}
      <div class="hello-cho"></div>
      ${chamBn('home')}
      <div class="balance"><span>${TAI_KHOAN[0].so}</span><strong>${money(TAI_KHOAN[0].du)} <u>VND</u></strong>
        <div>${btn(NA, 'y', pic('chuyen', 24) + 'Chuyển tiền')}${btn(NA, 'g', pic('maqr', 24) + 'Mã QR')}</div></div>
      <h3 class="sec">Sản phẩm &amp; dịch vụ ${btn(NA, 'link', 'Tuỳ chỉnh')}</h3>${shortcuts(DICH_VU_TRANG_CHU)}
      <h3 class="sec">Giao dịch chờ duyệt</h3>${btn(NA, 'wait', `<i>${pic('dscho', 24)}</i>` + `<span>Quý khách có ${420 + kho.lenh.filter(l => l.moi && l.tt === 'cho').length } giao dịch đang chờ được phê duyệt</span>`)}
      <div class="menu ic3">${[['vayl', 'Tỷ giá'], ['laisuat', 'Lãi suất tiền gửi'], ['hd1', 'Hướng dẫn']].map(([i, t]) => btn(NA, '', `<img src="assets/${i}.svg" width="20" height="20" alt=""><span>${t}</span>${I.right}`)).join('')}</div>
      </div>
      <div class="hh">${btn('o-avatar', 'ava', '<img src="assets/avatar.png" width="40" height="40" alt="">', 'aria-label="Về màn đăng nhập"')}
        <div class="hh-t"><p class="c">Xin chào<b>${CONG_TY.nguoiDung}</b></p><p class="d">${TAI_KHOAN[0].so}<b>${money(TAI_KHOAN[0].du)} <u>VND</u></b></p></div>
        <div class="hh-a"><div class="c">${btn(NA, 'rd', pic('tainghe', 24), 'aria-label="Hỗ trợ"')}${btn(NA, 'rd', pic('chuong', 24) + '<em>99+</em>', 'aria-label="Thông báo"')}</div>
          <div class="d">${btn(NA, 'rd v', pic('chuyen', 24), 'aria-label="Chuyển tiền"')}${btn(NA, 'rd', pic('maqr', 24), 'aria-label="Mã QR"')}</div></div></div>${nav(0)}`,

    services: () => `<div class="scroll svc"><div class="head"></div><h1>Sản phẩm &amp; dịch vụ</h1>
      ${DICH_VU.map(([t, l]) => `<h3 class="sec">${t}</h3>${shortcuts(l)}`).join('')}</div>
      <div class="dvh"><b aria-hidden="true">Sản phẩm &amp; dịch vụ</b>${btn(NA, 'ic r', I.search, 'aria-label="Tìm dịch vụ"')}</div>${nav(1)}`,

    dichvuthue: () => `<div class="scroll">${head('Chọn dịch vụ quý khách muốn sử dụng')}<div class="opts">
      ${option('opt-thue', pic('c-thue', 28), 'Thanh toán thuế', 'Nộp các khoản thuế, phí và nghĩa vụ tài chính trong nước')}
      ${option('opt-chungtu', pic('c-chungtu', 28), 'Tra cứu chứng từ thuế', 'Tra cứu và quản lý chứng từ của các giao dịch nộp thuế')}</div></div>`,

    loaithue: () => `<div class="scroll">${head('Chọn loại thuế mà quý khách muốn nộp')}<div class="opts">
      ${option('opt-noidia', pic('c-noidia', 28), 'Thanh toán thuế nội địa', 'Nộp các khoản thuế, phí và nghĩa vụ tài chính trong nước')}
      ${option('opt-truocba', pic('c-truocba', 28), 'Thanh toán lệ phí trước bạ', 'Nộp lệ phí trước bạ cho phương tiện, tài sản theo quy định')}
      ${option('opt-tim', I.search, 'Tìm kiếm mã định danh khoản nộp', 'Tra cứu chính xác mã ID khoản nộp mà quý khách muốn', true)}</div></div>`,

    nhom: () => `<div class="scroll">${head('Chọn nhóm thông tin nộp ngân sách mà quý khách muốn nộp')}<div class="opts">
      ${NHOM_NGAN_SACH.map((g, i) => btn('grp-' + i, 'box grp', g.map(field).join(''))).join('')}</div></div>`,

    danhsach: () => `<div class="scroll list${K().motKhoan ? ' radio' : ''}">${head(K().tieuDe)}
      <p class="lead">${K().dan}</p>
      ${searchBox('search', K().goi)}
      <div id="items">${items()}</div></div><div id="bar" class="bar">${bar()}</div>`,

    timloai: () => `<div class="scroll">${head('Chọn loại thuế mà quý khách muốn tìm kiếm')}<div class="opts">
      ${option('opt-tim-noidia', pic('c-noidia', 28), 'Tìm kiếm thuế nội địa', 'Nộp các khoản thuế, phí và nghĩa vụ tài chính trong nước')}
      ${option('opt-tim-truocba', pic('c-truocba', 28), 'Tìm kiếm lệ phí trước bạ', 'Nộp lệ phí trước bạ cho phương tiện, tài sản theo quy định')}</div></div>`,

    tim: () => `<div class="scroll tim">${head(K().tim)}
      ${S.kind === 'noidia' ? '' : `<div class="seg" role="tablist">${[['xe', 'Lệ phí oto, xe máy'], ['dat', 'Lệ phí nhà đất']].map(([k, t]) => btn('lp-' + k, S.kind === k ? 'on' : '', t, `role="tab" aria-selected="${S.kind === k}"`)).join('')}</div>`}
      ${searchBox('tim-q', '')}
      <div id="items">${ketQua()}</div></div>
      <div class="bar one plain">${btn('tim-go', 'cta main', 'Tìm kiếm', S.q.trim() ? '' : 'disabled')}</div>${dan() && !S.q ? BAN_PHIM : ''}`,

    mot: () => `<div class="scroll list don">${head('Chọn danh mục thuế mà quý khách muốn nộp')}
      <p class="lead hep">Quý khách vui lòng kiểm tra lại thông tin khoản nộp và chọn kỳ thuế đối với những khoản còn trống</p>
      <div id="items">${items()}</div></div><div id="bar" class="bar">${bar()}</div>`,

    tracuu: () => `<div class="scroll tc"><div class="topbar">${btn('back', 'ic', I.back, 'aria-label="Quay lại"')}<b>Tra cứu chứng từ thuế</b>${btn('loc', 'ic r', I.loc, 'aria-label="Bộ lọc"')}</div>
      ${searchBox('search', 'Nhập mã giao dịch')}<div id="items">${items()}</div></div><div id="bar" class="bar chon">${bar()}</div>`,

    chitietgd: () => { const g = chungTu().find(c => c.id === S.gd), l = g.khoan.map(item), tien = l.reduce((a, k) => a + k.no, 0); return `<div class="scroll cf gdct"><div class="topbar">${btn('back', 'ic', I.back, 'aria-label="Quay lại"')}<b>Chi tiết giao dịch</b>${btn('taict', 'link', 'Tải chứng từ')}</div>
      <p class="sum">Số tiền thuế cần thanh toán<strong>${money(tien)} <u>VND</u></strong></p>
      ${block('Thông tin người nộp thuế', nguoiNop(g.tk))}${block('Thông tin tài khoản thu ngân sách nhà nước', THU_NSNN)}
      <h3 class="sec">Thông tin khoản nộp</h3>${l.map(k => `<article class="item"><div class="it-top">${field(['Mã định danh khoản nộp', k.ma])}${btn('detail-' + k.ma, 'link', 'Xem chi tiết' + I.right)}</div>
        <div class="gd-ct">${field(['Dư nợ cuối kỳ', money(k.no) + ' VND'])}${field(['Diễn giải', loaiOf(k) === 'noidia' ? 'Thanh toán thuế xuất nhập khẩu hàng hoá - ' + CONG_TY.ten : 'Nộp lệ phí trước bạ - ' + CONG_TY.ten])}</div></article>`).join('')}
      ${block(NHOM_THUE[loaiOf(l[0])].muc, noiDungThue(g.khoan))}
      <div class="box two gd-tt">${field(['Mã giao dịch', g.id])}<div class="field"><span>Trạng thái</span><em>DUYỆT THÀNH CÔNG</em></div>${field(['Người tạo lệnh', 'Maker_01'])}${field(['Thời gian tạo lệnh', '16:20 - ' + g.ngay])}</div></div>`; },

    /* Màn lưu tệp của hệ điều hành, vẽ lại với tên thư mục minh hoạ */
    /* Tấm lưu tệp của iOS: phủ lên màn đang xem, màn đó lùi lại phía sau */
    luutep: () => `<div class="sau" inert aria-hidden="true">${SCREENS[S.tuMan || 'tracuu']()}</div><div class="ios" role="dialog" aria-modal="true" aria-label="Lưu tệp"><div class="ios-top">${btn('back', '', I.back + 'iCloud Drive')}<b>Tải về</b>${btn('luu', '', 'Lưu')}</div><div class="ios-s">${I.search}Tìm kiếm</div>
      <div class="ios-g">${['Chứng từ 2024', 'Chứng từ 2025', 'Hoá đơn', 'Hợp đồng', 'Sao kê', 'Báo cáo thuế'].map(t => `<div><i></i>${t}</div>`).join('')}</div>
      <div class="ios-f"><i>PDF</i><span>${tenTep()}</span></div></div>`,

    xacnhan: () => `<div class="scroll cf"><div class="topbar">${btn('back', 'ic', I.back, 'aria-label="Quay lại"')}<b>Xác nhận</b></div>
      <p class="sum">${K().tong}<strong>${money(total())} <u>VND</u></strong></p>
      ${block('Thông tin người nộp thuế', nguoiNop(S.acc))}${block('Thông tin thu ngân sách nhà nước', THU_NSNN)}
      <h3 class="sec">Thông tin khoản nộp</h3>${chosen().map(khoanGon).join('')}
      ${block(K().muc, noiDungThue())}</div>
      <div class="bar one">${btn('xacnhan', 'cta', 'Xác nhận')}</div>`,

    thanhcong: () => { const o = order(); return `<div class="scroll ok"><img class="lg" src="assets/pvcombank.png" width="113" height="64" alt="PVcomBank">
      <div class="paper"><img class="ck" src="assets/check.png" width="58" height="58" alt=""><h2>Tạo lệnh thanh toán thuế thành công</h2>
        <strong>${money(o.total)} <u>VND</u></strong><time>${GIAO_DICH.luc}</time>
        <div class="two">${[['Số tài khoản', TAI_KHOAN[o.acc].so], ['Tên tài khoản', CONG_TY.ten], ['Mã giao dịch', o.id], ['Dịch vụ', NHOM_THUE[loaiOf(item(o.items[0]))].dichVu]].map(field).join('')}</div>
        <h3 class="sec">Thông tin khoản nộp</h3>${o.items.map(item).map(khoanGon).join('')}
        ${btn('xemthem', 'more', I.info + 'Xem thêm')}</div></div>
      <div class="bar one three">${btn('nav-home', 'sq', I.home, 'aria-label="Về Trang chủ"')}${loaiOf(item(o.items[0])) === 'noidia' ? btn(NA, 'sq', I.down, 'aria-label="Tải xuống"') : ''}${btn('khac', 'cta', 'Thanh toán danh mục khác')}</div>`; }
  };

  const searchBox = (a, goi) => `<div class="search" data-act="${a}">${I.search}<input id="q" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="${goi || ' '}" aria-label="${goi || K().tim}" value="${esc(S.q)}" data-khoa readonly>${btn('clear', 'clr', I.close, 'aria-label="Xoá từ khoá"')}</div>`;
  const phim = l => `<div>${[...l].map(c => `<i>${c}</i>`).join('')}</div>`;
  const BAN_PHIM = `<div class="kb" aria-hidden="true">${phim('QWERTYUIOP')}${phim('ASDFGHJKL')}<div><i class="g">⇧</i>${[...'ZXCVBNM'].map(c => `<i>${c}</i>`).join('')}<i class="g">⌫</i></div><div><i class="w g">123</i><i class="sp">space</i><i class="w g">Go</i></div></div>`;
  const TRONG = `<div class="empty"><img src="assets/trong.png" width="143" alt="">Danh sách trống</div>`;
  const tenTep = () => { const l = S.tuMan === 'tracuu' ? S.chon : [S.gd]; return l.length > 1 ? `Chứng từ thuế - ${l.length} tệp.pdf` : `Chứng từ thuế - ${l[0]}.pdf`; };
  const thongSo = k => `<div class="it-grid">${field(['Kỳ thuế', kyOf(k) || 'Chưa có'])}${field(['Dư nợ cuối kỳ', money(k.no) + ' VND'])}${field(['Chương', k.chuong])}${field(['Tiểu mục', k.muc])}</div>`;
  const khop = (k, q) => [k.ma, k.toKhai, k.hoSo].some(v => v && v.includes(q));
  function ketQua() {
    if (!S.found) return '';
    const l = dsNop().filter(k => khop(k, S.q.trim().toUpperCase()));
    return l.length ? l.map(k => `<article class="item"><div class="it-top">${field(['Mã định danh khoản nộp', k.ma])}${btn('tt-' + k.ma, 'link', 'Thanh toán' + I.right)}</div>${thongSo(k)}</article>`).join('') : TRONG;
  }
  const ngaySo = d => +d.split('/').reverse().join('');
  const tienGD = g => g.khoan.reduce((a, m) => a + item(m).no, 0);
  function dsChungTu() {
    const q = S.q.trim().toUpperCase(), f = S.loc, so = v => +v.replace(/\D/g, '');
    return chungTu().filter(g => g.id.includes(q) && (f.tk === '' || g.tk === +f.tk) && (!f.tu || ngaySo(g.ngay) >= ngaySo(f.tu)) && (!f.den || ngaySo(g.ngay) <= ngaySo(f.den)) && (!f.st || tienGD(g) >= so(f.st)) && (!f.sd || tienGD(g) <= so(f.sd)));
  }
  function theChungTu() {
    const l = dsChungTu(); if (!l.length) return TRONG;
    return l.map((g, i) => `${i && l[i - 1].nhom === g.nhom ? '' : `<h4>${g.nhom}</h4>`}<article class="gdc" data-act="gd-${g.id}"><div class="gdc-t">${btn('ck-' + g.id, 'ck', '<i></i>', `role="checkbox" aria-checked="${S.chon.includes(g.id)}" aria-label="Chọn giao dịch ${g.id}"`)}<button type="button" data-act="gd-${g.id}"><b>${g.ten}</b><span>${NOI_THU}</span></button></div>
      <p>Mã giao dịch<b>${g.id}</b></p><p>Tổng số tiền nộp thuế<b>${money(tienGD(g))} VND</b></p></article>`).join('');
  }
  function items() {
    if (DS_KHAC[S.screen]) return DS_KHAC[S.screen]();
    if (S.screen === 'tracuu') return theChungTu();
    const q = S.q.trim().toUpperCase(), mot = S.screen === 'mot';
    const l = mot ? chosen() : dsNop().filter(k => khop(k, q));
    if (!l.length) return TRONG;
    return l.map(k => {
      const on = !mot && S.picked.includes(k.ma), ky = kyOf(k);
      return `<article class="item${on ? ' on' : ''}" data-ma="${k.ma}"><div class="it-top">
        ${mot ? field(['Mã định danh khoản nộp', k.ma]) : btn('pick-' + k.ma, 'pk', `<i></i><span>Mã định danh khoản nộp<b>${k.ma}</b></span>`, `role="${K().motKhoan ? 'radio' : 'checkbox'}" aria-checked="${on}"`)}
        ${btn('detail-' + k.ma, 'link', 'Xem chi tiết' + I.right)}</div>
        <div class="it-grid">${btn('ky-' + k.ma, 'field kyb', `<span>Kỳ thuế</span><b>${ky || 'Chọn kỳ thuế'}</b>`)}${field(['Dư nợ cuối kỳ', money(k.no) + ' VND'])}${field(['Chương', k.chuong])}${field(['Tiểu mục', k.muc])}</div></article>`;
    }).join('');
  }
  function bar() {
    if (S.screen === 'tracuu') {
      const l = dsChungTu().map(g => g.id), n = S.chon.length, all = n && l.every(i => S.chon.includes(i));
      return `<div class="ch">${btn('chonhet', 'ck', '<i></i><span>Chọn tất cả</span>', `role="checkbox" aria-checked="${all ? 'true' : n ? 'mixed' : 'false'}"`)}<span>Đang chọn <b>${n}</b> giao dịch</span></div>${btn('taict', 'cta main', 'Tải chứng từ', n ? '' : 'disabled')}`;
    }
    const a = TAI_KHOAN[S.acc];
    return `<div class="src">${pic('logo', 22)}<span>${a.so}</span><b>${money(a.du)} VND</b>${btn('doi', 'link', 'Đổi')}</div>
      ${short() ? '<p class="err">Tài khoản không đủ số dư</p>' : ''}
      <div class="tot">${field(['Tổng kỳ thuế đã chọn', S.picked.length + (K().motKhoan || S.screen === 'mot' ? '/1' : '/5')])}${field(['Tổng tiền nộp', money(total()) + ' VND'])}</div>
      <div class="go">${btn('tiep', 'cta main', 'Tiếp tục', canGo() ? '' : 'disabled')}</div>`;
  }

  /* ---------- Các tấm trượt và hộp thoại ---------- */
  const shHead = (t, back) => `<div class="sh-head">${back ? btn('sheet-back', 'ic', I.back, 'aria-label="Quay lại"') : ''}<b>${t || ''}</b>${btn('close', 'ic r', I.close, 'aria-label="Đóng"')}</div>`;
  const SHEETS = {
    chitiet: () => { const k = item(S.target);
      const tabs = `${shHead('Chi tiết')}<div class="seg" role="tablist">${['Thông tin khoản nộp', 'Thông tin thuế'].map((t, i) => btn('tab-' + i, S.tab === i ? 'on' : '', t, `role="tab" aria-selected="${S.tab === i}"`)).join('')}</div>`;
      /* Hai tab cùng một chiều cao để tấm không nhảy khi đổi tab */
      if (k.loai) return ['tall flush to', tabs + (S.tab ? `<div class="sh-scroll"><div class="box fill">${THONG_TIN_THUE.map(field).join('')}</div></div>` : `<div class="sh-scroll">${k.loai === 'xe'
        ? block('Thông tin xe', [['Số tờ khai', k.toKhai], ['Số máy', k.soMay], ['Số khung', k.soKhung], ['Đặc điểm phương tiện', k.dacDiem]])
        : block('Thông tin đất', [['Địa chỉ tài sản', CONG_TY.diaChi], ['Mã giấy chuyển nhượng', k.chuyenNhuong], ['Số thửa đất', k.thua], ['Số tờ bản đồ', k.banDo]])}
        ${block('Thông tin khoản nộp', [['Mã định danh khoản nộp', k.ma], ...(k.loai === 'dat' ? [['Hạn nộp', k.han], ['Mã hồ sơ', k.hoSo]] : []), ['Kỳ thuế', kyOf(k) || 'Chưa chọn'], ['Chương', k.chuong], ['Tiểu mục', k.muc], ['Nội dung', 'Lệ phí trước bạ'], ['Dư nợ cuối kỳ', money(k.no) + ' VND']])}</div>`)];
      const rows = S.tab ? THONG_TIN_THUE : [['Mã định danh khoản nộp', k.ma], ['Kỳ thuế', kyOf(k) || 'Chưa chọn'], ['Chương', k.chuong], ['Tiểu mục', k.muc], ['Diễn giải', 'Thanh toan thue noi dia'], ['Dư nợ cuối kỳ', money(k.no) + ' VND']];
      return ['tall', `${shHead('Chi tiết')}<div class="seg" role="tablist">${['Thông tin khoản nộp', 'Thông tin thuế'].map((t, i) => btn('tab-' + i, S.tab === i ? 'on' : '', t, `role="tab" aria-selected="${S.tab === i}"`)).join('')}</div><div class="box fill">${rows.map(field).join('')}</div>`]; },
    loaiky: () => ['auto flush', `${shHead('')}<div class="sh-scroll"><h1>Chọn kỳ thuế cho các danh mục quý khách đã chọn</h1><div class="opts">${Object.entries(LOAI_KY).filter(([, v]) => !v.an).map(([k, v]) => btn('loai-' + k, 'kind', `<b>${v.ten}</b>${v.phu ? `<small>${v.phu}</small>` : ''}`)).join('')}</div></div>`],
    nhapky: () => { const v = LOAI_KY[S.kyType]; return ['auto', `${shHead('', !v.an)}<h1>${v.hoi}</h1>${v.luuy ? `<p class="lead">${v.luuy}</p>` : ''}
      <div class="date" data-act="ngay">${pic('dinhky', 24)}<input id="kyv" type="text" inputmode="numeric" autocomplete="off" placeholder="${v.goi}" aria-label="${v.hoi}" value="${S.kyVal}" data-khoa readonly></div>${btn('ky-ok', 'cta', 'Xác nhận', kyValid() ? '' : 'disabled')}`]; },
    taikhoan: () => ['auto', `${shHead('')}<div class="sh-scroll"><h1>Chọn tài khoản quý khách muốn thay đổi</h1>${['Tài khoản thanh toán', 'Tài khoản thấu chi'].map(n => `<h4>${n}</h4>` + TAI_KHOAN.map((a, i) => a.nhom !== n ? '' : btn('tk-' + i, 'acc' + (S.accTmp === i ? ' on' : ''), `<span class="a1"><i></i><span><b>${a.so}</b><small>${a.ten}</small></span></span><span class="a2">Số dư khả dụng<b>${money(a.du)} VND</b></span>`, `role="radio" aria-checked="${S.accTmp === i}"`)).join('')).join('')}</div>${btn('tk-ok', 'cta', 'Xác nhận')}`],
    chitietlenh: () => ['tall flush', `${shHead('Chi tiết')}<div class="sh-scroll">${block('Thông tin người nộp thuế', nguoiNop(order().acc))}${block('Thông tin nộp thuế nội địa', noiDungThue())}${block('Thông tin tài khoản thu ngân sách nhà nước', THU_NSNN)}</div>`]
  };
  Object.assign(SHEETS, {
    lephi: () => ['auto', `${shHead('')}<h1>Chọn lệ phí trước bạ mà quý khách muốn nộp</h1><div class="opts">
      ${option('opt-xe', '<img src="assets/xe.svg" width="20" height="20" alt="">', 'Lệ phí trước bạ oto, xe máy', 'Nộp lệ phí trước bạ cho phương tiện oto, xe máy,.. theo quy định')}
      ${option('opt-dat', '<img src="assets/nha.svg" width="20" height="20" alt="">', 'Lệ phí trước bạ nhà đất', 'Nộp lệ phí trước bạ cho tài sản nhà đất theo quy định')}</div>`],
    boloc: () => { const f = S.locTmp; const o = (k, l, g, ic) => `<label class="lf"><b>${l}</b><span data-act="loc-${k}"><input id="loc-${k}" type="text" inputmode="numeric" autocomplete="off" placeholder="${g}" value="${f[k]}" data-khoa readonly>${ic || ''}</span></label>`;
      return ['auto', `${shHead('Bộ lọc')}<div class="lf-g"><label class="lf all"><b>Tài khoản trích nợ</b><span><select id="loc-tk" ${dan() ? 'disabled' : ''}><option value="">Tất cả</option>${TAI_KHOAN.map((a, i) => `<option value="${i}" ${f.tk === String(i) ? 'selected' : ''}>${a.so}</option>`).join('')}</select>${I.right}</span></label>
      ${o('tu', 'Giao dịch từ ngày', 'dd/mm/yyyy', I.lich)}${o('den', 'Đến ngày', 'dd/mm/yyyy', I.lich)}${o('st', 'Số tiền từ', 'Nhập số tiền')}${o('sd', 'Đến số tiền', 'Nhập số tiền')}</div>
      ${btn('loc-ok', 'cta main', 'Tra cứu', locValid() ? '' : 'disabled')}${btn('loc-xoa', 'cta phu', 'Đặt lại mặc định')}`]; },
    taixuong: () => ['auto', `${shHead('Tải xuống chứng từ')}<h3 class="sec">Định dạng file PDF</h3><div class="fm">${[['kyso', 'PDF có chữ ký số', 'File giấy báo kèm chữ ký số từ PVcomBank, có giá trị pháp lý, dùng cho mục đích hành chính, kế toán.'], ['thuong', 'PDF thông thường', 'File giấy báo không có chữ ký số, chỉ dùng để tham khảo, đối chiếu thông tin nội bộ.']].map(([k, t, d]) => btn('fmt-' + k, 'fmt' + (S.fmt === k ? ' on' : ''), `<i></i><span><b>${t}</b><small>${d}</small></span>${k === 'kyso' ? '<em>Khuyến nghị</em>' : ''}`, `role="radio" aria-checked="${S.fmt === k}"`)).join('')}</div>${btn('tai-ok', 'cta main', 'Xác nhận')}`]
  });
  const MODALS = {
    matkhau: () => `<i class="gr"><svg class="f" viewBox="0 0 24 24"><path fill="#12B347" d="M15.993 10.222 11.375 14.840a.748.748 0 0 1-1.061 0L8.005 12.531a.750.750 0 0 1 1.060-1.061l1.780 1.779 4.087-4.088a.750.750 0 0 1 1.061 1.061ZM12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24Z"/></svg></i><h2>Tải chứng từ thành công</h2><p>Vui lòng sao chép mật khẩu bên dưới để mở tệp tài liệu sau khi tải xuống.</p>
      <div class="mk"><span>${MAT_KHAU_TEP}</span>${btn('chep', 'ic', I.chep, 'aria-label="Sao chép mật khẩu"')}</div><div class="tep">Tên tệp có chứa mật khẩu theo cú pháp<div><img src="assets/tep.svg" width="22" height="20" alt=""><span>Tên tệp - mã giao dịch - <b>mật khẩu</b>.pdf</span></div><small>VD: Account statement - 151...216 - <b>${MAT_KHAU_TEP}</b>.pdf</small></div>${btn('modal-ok', 'cta main', 'Đã hiểu')}`,
    qua5: () => ['Vượt quá số lượng khoản nộp', 'Khoản gộp của quý khách không thể vượt quá 5 khoản mỗi lần thanh toán', '', 'Đã hiểu'],
    choduyet: () => ['Mã định danh khoản nộp đang chờ phê duyệt', 'Danh sách chọn của quý khách có khoản nộp đang chờ phê duyệt',
      `<div class="box pend"><span>Khoản nộp đang chờ phê duyệt</span>${S.picked.filter(m => dangCho().includes(m)).map(m => field(['Mã định danh khoản nộp', m])).join('')}</div>`, 'Chọn lại khoản nộp']
  };

  /* ---------- Vẽ ---------- */
  const laTep = c => c === 'luutep' || c === 'o-tep', TOI = ['o-cam', 'o-qr'];
  function drawScreen(anim) {
    const box = $('#screens'), old = box.lastElementChild;
    const el = document.createElement('section');
    el.className = 'screen s-' + S.screen; el.innerHTML = SCREENS[S.screen]();
    [...box.children].forEach(c => c !== old && c.remove());
    box.append(el); $('#statusbar').className = laTep(S.screen) || TOI.includes(S.screen) ? 'dark' : '';
    if (!old) return;
    old.inert = true;
    const mo = laTep(S.screen), dong = old.matches('.s-luutep,.s-o-tep');
    if (mo !== dong) { const a = $('.scroll', old), b = $('.scroll', el); if (a && b) b.scrollTop = a.scrollTop; }
    if (!anim || reduced.matches) return old.remove();
    if (mo !== dong) {
      (mo ? el : old).classList.add(mo ? 'mo-tep' : 'dong-tep');
      return setTimeout(() => { old.remove(); el.classList.remove('mo-tep'); }, 380);
    }
    const app = anim.startsWith('app'); // sang app khác: hai app thu thành thẻ rồi trượt như iPhone
    if (app) $('#device').classList.add('doi-app');
    el.classList.add('in-' + anim); old.classList.add('out-' + anim);
    setTimeout(() => { old.remove(); el.classList.remove('in-' + anim); if (app) $('#device').classList.remove('doi-app'); }, anim === 'fade' ? 260 : app ? 620 : 440);
  }
  function drawSheet(anim = true) {
    const layer = $('#sheet-layer'), cur = $('.sheet', layer);
    if (!S.sheet) {
      if (!cur) return;
      layer.classList.remove('open'); $('#screens').inert = false;
      const gone = [...layer.children];
      setTimeout(() => gone.forEach(g => g.remove()), anim && !reduced.matches ? 340 : 0);
      return;
    }
    const [size, html] = SHEETS[S.sheet]();
    const same = cur && layer.classList.contains('open');
    const y = same && $('.sh-scroll', cur) ? $('.sh-scroll', cur).scrollTop : 0;
    const keep = same && cur.dataset.name === S.sheet, caoCu = same ? cur.offsetHeight : 0;
    /* Đổi tab trong cùng một tấm: giữ nguyên thanh tab để ô trắng trượt sang, chỉ thay nội dung */
    if (keep && $('.seg', cur) && cur.className === 'sheet ' + size) {
      const t = document.createElement('div'); t.innerHTML = html;
      [...$('.seg', cur).children].forEach((b, i) => { const m = $('.seg', t).children[i]; b.className = m.className; b.setAttribute('aria-selected', m.getAttribute('aria-selected')); });
      let n = $('.seg', cur).nextElementSibling; while (n) { const x = n.nextElementSibling; n.remove(); n = x; }
      let m = $('.seg', t).nextElementSibling; while (m) { const x = m.nextElementSibling; m.classList.add('hien'); cur.append(m); m = x; }
      return;
    }
    layer.innerHTML = `<div class="shade" data-act="close"></div><div class="sheet ${size}" data-name="${S.sheet}" role="dialog" aria-modal="true"><div class="grab"></div>${html}</div>`;
    if (keep && $('.sh-scroll', layer)) $('.sh-scroll', layer).scrollTop = y;
    $('#screens').inert = true;
    if (!same && anim) layer.offsetHeight;
    layer.classList.add('open');
    /* Đổi sang tấm khác: chiều cao co giãn liền mạch, không giật */
    const moi = $('.sheet', layer), cao = moi.offsetHeight;
    if (same && !keep && !reduced.matches && caoCu !== cao) moi.animate([{ height: caoCu + 'px' }, { height: cao + 'px' }], { duration: 320, easing: 'cubic-bezier(.32,.72,0,1)' });
    if (same && !keep) [...moi.children].slice(1).forEach(c => c.classList.add('hien'));
  }
  function drawModal() {
    const l = $('#modal-layer');
    if (!S.modal) { const c = [...l.children]; if (c.length && !reduced.matches) { l.classList.add('dong'); setTimeout(() => { c.forEach(x => x.remove()); l.classList.remove('dong'); }, 180); } else l.innerHTML = ''; return; }
    l.classList.remove('dong');
    const m = MODALS[S.modal]();
    if (m.tho) { l.innerHTML = m.tho; return; }
    if (typeof m === 'string') { l.innerHTML = `<div class="shade on"></div><div class="modal" role="alertdialog" aria-modal="true">${m}</div>`; return; }
    const [t, d, x, b] = m;
    l.innerHTML = `<div class="shade on"></div><div class="modal" role="alertdialog" aria-modal="true"><i>${I.warn}</i><h2>${t}</h2><p>${d}</p>${x}${btn('modal-ok', 'cta main', b)}</div>`;
  }
  function refreshList() {
    if (!['danhsach', 'mot', 'tracuu', 'tim'].includes(S.screen) && !DS_KHAC[S.screen]) return;
    const el = $('#screens').lastElementChild, i = $('#q', el);
    if (S.screen === 'tim') { $('#items', el).innerHTML = ketQua(); $('[data-act="tim-go"]', el).disabled = !S.q.trim(); if (S.q) $('.kb', el)?.remove(); }
    else { $('#items', el).innerHTML = items(); if ($('#bar', el)) $('#bar', el).innerHTML = bar(); }
    if (!i) return;
    if (i.value !== S.q) i.value = S.q;
    $('.search', el).classList.toggle('act', !!S.q || document.activeElement === i || (S.screen === 'tim' && dan()));
  }

  /* Hàm chuyển màn duy nhất */
  function go(screen, anim = 'fwd', keepHist) {
    stopTimers();
    if (!keepHist && S.screen !== screen) hist.push(S.screen);
    S.screen = screen; S.sheet = null; S.modal = null;
    /* Đang mở tấm trượt mà sang màn khác: tấm đi cùng màn cũ, không chạy hai chuyển động một lúc */
    const lop = $('#sheet-layer');
    if (lop.classList.contains('open') && anim && !reduced.matches && !laTep(screen)) {
      const k = document.createElement('div'); k.className = 'kem open'; k.append(...lop.childNodes); $('#screens').lastElementChild.append(k); lop.classList.remove('open'); $('#screens').inert = false;
    }
    drawModal(); drawSheet(); drawScreen(anim); refreshList();
  }
  const sheet = name => { stopTimers(); S.sheet = name; drawSheet(); };

  /* ---------- Kỳ thuế ---------- */
  const fmtKy = raw => theoMau(raw, LOAI_KY[S.kyType].mau);
  function theoMau(raw, m) {
    const pre = m.startsWith('00/') ? m.slice(0, 6) : '';
    let v = raw.toUpperCase();
    if (pre) { let i = 0; while (i < pre.length && v[i] === pre[i]) i++; v = v.slice(i); }
    const d = v.replace(/\D/g, ''); if (!d) return '';
    let out = '', n = 0;
    for (const c of m) { if (c === 'd') { if (n >= d.length) break; out += d[n++]; } else { if (n >= d.length && n) break; out += c; } }
    return out;
  }
  const ngayDung = v => { const p = v.split('/'), y = p[2].length === 2 ? 2000 + +p[2] : +p[2], t = new Date(y, p[1] - 1, +p[0]); return y >= 2000 && y <= 2100 && t.getMonth() === p[1] - 1 && t.getDate() === +p[0]; };
  const locValid = () => ['tu', 'den'].every(k => !S.locTmp[k] || (S.locTmp[k].length === 10 && ngayDung(S.locTmp[k])));
  function setLoc(k, raw) {
    S.locTmp[k] = k === 'tu' || k === 'den' ? theoMau(raw, 'dd/dd/dddd') : raw.replace(/\D/g, '').slice(0, 13).replace(/\B(?=(\d{3})+$)/g, ',');
    const i = $('#loc-' + k); if (!i) return; i.value = S.locTmp[k]; $('[data-act="loc-ok"]').disabled = !locValid();
    if (k === 'tu' || k === 'den') i.parentElement.classList.toggle('bad', S.locTmp[k].length === 10 && !ngayDung(S.locTmp[k]));
  }
  function kyValid() {
    const v = S.kyVal, L = LOAI_KY[S.kyType];
    if (v.length !== L.mau.length) return false;
    if (L.mau.startsWith('dd/dd/')) return ngayDung(v);
    const y = +v.slice(-4); if (y < 2000 || y > 2100) return false;
    const p = v.split('/');
    if (L.mau === 'dd/dddd') return +p[0] >= 1 && +p[0] <= 12;
    if (L.mau[0] === 'Q') return /^Q[1-4]/.test(v);
    if (L.mau[0] === 'K') return /^K[12]/.test(v);
    return true;
  }
  function setKy(raw) {
    S.kyVal = fmtKy(raw);
    const i = $('#kyv'); if (!i) return;
    i.value = S.kyVal; $('[data-act="ky-ok"]').disabled = !kyValid();
    i.parentElement.classList.toggle('bad', S.kyVal.length === LOAI_KY[S.kyType].mau.length && !kyValid());
  }
  /* Mọi ô nhập: đang trống thì bấm vào là demo điền hộ, đã có chữ thì bấm lại để tự sửa */
  const mauTim = () => {
    if (S.screen === 'tim') return S.kind === 'noidia' ? 'JF24686789' : K().ds[0][S.kind === 'xe' ? 'toKhai' : 'hoSo'];
    if (S.screen === 'tracuu') return dsChungTu()[0]?.id;
    if (DS_KHAC[S.screen]) return $('#items [data-act^="cx-"]')?.dataset.act.slice(3);
    const l = dsNop(); return (l[1] || l[0])?.ma;
  };
  function dienTim() {
    if (!dan() && S.q) return moSua('#q');
    const t = dan() ? F.nhap : mauTim(); if (!t) return;
    typeIn(t, v => { S.q = v; refreshList(); }, advance); return false;
  }
  const moSua = id => { const i = $(id); i.readOnly = false; i.focus(); };
  function typeIn(text, set, done) {
    busy = true; let n = 0;
    const tick = () => { set(text.slice(0, ++n)); n < text.length ? after(55, tick) : (busy = false, done()); };
    tick();
  }

  /* ---------- Thao tác. Trả về false nếu bước chưa hoàn thành (chạy tiếp sau) ---------- */
  function act(a, el) {
    const [k, v] = [a.split('-')[0], a.slice(a.indexOf('-') + 1)];
    switch (a) {
      case 'nav-dv': if (S.screen !== 'services') go('services', 'fade'); return;
      case 'nav-home': if (S.screen !== 'home') { const f = S.screen === 'services' ? 'fade' : 'back'; resetOrder(); go('home', f, true); hist = []; } return;
      case 'svc-thue': return go('dichvuthue');
      case 'opt-thue': return go('loaithue');
      case 'opt-noidia': chonNhom('noidia'); return go('nhom');
      case 'opt-truocba': return sheet('lephi');
      case 'opt-xe': case 'opt-dat': chonNhom(a.slice(4)); return go('danhsach');
      case 'opt-tim': return go('timloai');
      case 'opt-tim-noidia': case 'opt-tim-truocba': chonNhom(a === 'opt-tim-noidia' ? 'noidia' : 'xe'); return go('tim');
      case 'opt-chungtu': Object.assign(S, { q: '', chon: [], loc: { ...LOC0 } }); return go('tracuu');
      case 'tim-q':
        return dienTim();
      case 'tim-go': S.found = true; document.activeElement?.blur?.(); refreshList(); return;
      case 'loc': S.locTmp = { ...S.loc }; return sheet('boloc');
      case 'loc-tu': case 'loc-den': case 'loc-st': case 'loc-sd': { const f = a.slice(4);
        if (!dan() && S.locTmp[f]) { moSua('#' + a); return; }
        typeIn({ tu: '01/12/2024', den: '31/12/2024', st: '100000000', sd: '500000000' }[f], t => setLoc(f, t), advance); return false; }
      case 'loc-ok': S.loc = { ...S.locTmp }; S.chon = S.chon.filter(i => dsChungTu().some(g => g.id === i)); sheet(null); refreshList(); return;
      case 'loc-xoa': S.locTmp = { ...LOC0 }; return drawSheet();
      case 'chonhet': { const l = dsChungTu().map(g => g.id); S.chon = l.every(i => S.chon.includes(i)) ? [] : l; refreshList(); return; }
      case 'taict': S.tepXong = false; S.fmt = 'thuong'; return sheet('taixuong');
      case 'tai-ok': S.tuMan = S.screen; return go('luutep');
      case 'luu': {
        hist.pop(); go(S.tuMan, 'back', true);
        /* Bản có chữ ký số báo bằng hộp thoại kèm mật khẩu, không có toast. Bản thông thường chỉ báo bằng toast */
        if (S.fmt !== 'kyso') { S.tepXong = true; return toast('Tải xuống chứng từ thành công', true); }
        busy = true; after(420, () => { busy = false; S.modal = 'matkhau'; drawModal(); advance(); }); return false; }
      case 'chep': navigator.clipboard?.writeText(MAT_KHAU_TEP).catch(() => {}); return toast('Đã sao chép mật khẩu', true);
      case 'search': return dienTim();
      case 'clear': S.q = ''; S.found = false; refreshList(); $('#q').readOnly = true; $('#q').blur(); return;
      case 'close': return sheet(null);
      case 'sheet-back': return sheet('loaiky');
      case 'ngay':
        if (!dan() && S.kyVal) { moSua('#kyv'); return; }
        typeIn(LOAI_KY[S.kyType].dien, setKy, advance); return false;
      case 'ky-ok': S.ky[S.target] = S.kyVal; sheet(null); refreshList(); return;
      case 'doi': S.accTmp = S.acc; return sheet('taikhoan');
      case 'tk-ok': S.acc = S.accTmp; sheet(null); refreshList(); return;
      case 'tiep':
        if (S.picked.some(m => dangCho().includes(m))) { S.modal = 'choduyet'; drawModal(); return; }
        return go('xacnhan');
      case 'xacnhan':
        busy = true; el.classList.add('load'); el.innerHTML = '<i class="spin"></i>Đang tạo lệnh';
        after(1200, () => { createOrder(); go('thanhcong', 'fwd', true); hist = []; advance(); }); return false;
      case 'xemthem': return sheet('chitietlenh');
      case 'khac': {
        const t = S.tuTim, k = S.kind; resetOrder(); S.found = false;
        hist = ['home', 'dichvuthue', 'loaithue', ...(t ? ['timloai'] : k === 'noidia' ? ['nhom'] : [])]; return go(t ? 'tim' : 'danhsach', 'fwd', true); }
      case 'modal-ok': if (S.modal === 'matkhau') S.tepXong = true;
        if (S.modal === 'choduyet') { if (S.screen === 'mot') { S.modal = null; drawModal(); return back(); } S.picked = S.picked.filter(m => !dangCho().includes(m)); refreshList(); }
        S.modal = null; drawModal(); return;
      case 'back': return back();
      case NA: return toast('Chưa có trong bản demo');
    }
    for (const f of THEM) { const x = f(a, el, k, v); if (x !== undefined) return x === true ? undefined : x; }
    if (k === 'grp') return go('danhsach');
    if (k === 'pick') {
      if (K().motKhoan) { S.picked = [v]; document.querySelectorAll('.item').forEach(c => { const o = c.dataset.ma === v; c.classList.toggle('on', o); $('.pk', c).setAttribute('aria-checked', o); }); $('#bar').innerHTML = bar(); return; }
      if (S.picked.includes(v)) S.picked = S.picked.filter(m => m !== v);
      else if (S.picked.length >= 5) { S.modal = 'qua5'; drawModal(); return; }
      else S.picked.push(v);
      const on = S.picked.includes(v), c = $(`.item[data-ma="${v}"]`);
      c.classList.toggle('on', on); $('.pk', c).setAttribute('aria-checked', on);
      $('#bar').innerHTML = bar(); return;
    }
    if (k === 'detail') { S.target = v; S.tab = 0; return sheet('chitiet'); }
    if (k === 'tab') { S.tab = +v; return drawSheet(); }
    if (k === 'ky') { S.target = v; if (item(v).loai) return act('loai-truocba'); return sheet('loaiky'); }
    if (k === 'lp') { if (S.kind === v) return; chonNhom(v); drawScreen(); refreshList(); $('#q').readOnly = true; $('#q').blur(); return; }
    if (k === 'tt') { S.picked = [v]; S.target = v; S.tuTim = true; return go('mot'); }
    if (k === 'gd') { S.gd = v; return go('chitietgd'); }
    if (k === 'ck') { S.chon = S.chon.includes(v) ? S.chon.filter(i => i !== v) : [...S.chon, v]; refreshList(); return; }
    if (k === 'fmt') { S.fmt = v; return drawSheet(); }
    if (k === 'loai') { S.kyType = v; S.kyVal = ''; return sheet('nhapky'); }
    if (k === 'tk') { S.accTmp = +v; return drawSheet(); }
  }
  const THEM = []; // thao tác của phần mở rộng: trả true nếu xong, false nếu tự gọi advance sau
  const chonNhom = k => Object.assign(S, { kind: k, picked: [], q: '', found: false, tuTim: false, acc: 0, accTmp: 0, ky: Object.fromEntries(Object.entries(S.ky).filter(([m]) => dangCho().includes(m))) });
  function createOrder() {
    const id = 'FT' + (123456677 + 14 * kho.dem++);
    S.order = { id, items: S.picked.slice(), acc: S.acc, total: total() }; S.created = true;
    kho.lenh.unshift({ id, kind: S.kind, khoan: S.picked.slice(), acc: S.acc, tt: 'cho', nhom: 'Hôm nay', luc: GIAO_DICH.luc, ky: { ...S.ky }, moi: true }); kho.xet = id;
  }
  function resetOrder() { Object.assign(S, { picked: [], q: '', order: null, sheet: null, modal: null, ky: { ...S.ky } }); }
  function back() {
    if (S.sheet) return sheet(null);
    if (S.screen === 'mot') S.picked = [];
    const nha = VAI[vai].man, p = hist.pop() || (S.screen === nha ? null : nha);
    if (p) go(p, 'back', true);
  }

  /* ---------- Xem theo luồng ---------- */
  function preset(i, f = F) {
    const s = blank();
    for (let n = 0; n <= i; n++) { Object.assign(s, structuredClone(f.steps[n].st)); if (s.screen === 'mot') s.tuTim = true; }
    if (s.created) s.order = { id: kho.lenh.find(l => l.moi && l.khoan.join() === s.picked.join())?.id || 'FT' + GIAO_DICH.ma, items: s.picked.slice(), acc: s.acc, total: s.picked.reduce((a, m) => a + item(m).no, 0) };
    if (s.lenh) s.lenh = kho.xet;
    return s;
  }
  /* Dựng lại đường đã đi để nút quay lại về đúng màn khi nhảy bước */
  /* Nhảy bước thì kho lệnh cũng phải khớp với bước đó */
  function dongBoKho() {
    if (F.xetLenh) { const l = timLenh(kho.xet); if (l) { l.tt = step >= F.xetLenh[0] ? F.xetLenh[1] : 'cho'; l.lydo = S.lydo; } return; }
    if (VAI[vai].dv !== 'thue' || flowId.startsWith('chung-tu')) return;
    const mas = preset(N - 1).picked;
    kho.lenh = kho.lenh.filter(l => !(l.moi && l.khoan.some(m => mas.includes(m))));
    if (S.created) createOrder();
  }
  function lichSu(i) {
    const dau = NGA_RE.indexOf(preset(0).screen), h = NGA_RE.slice(0, Math.max(0, dau)).filter(c => c !== 'services');
    for (let n = 0; n <= i; n++) { const m = preset(n).screen, k = h.indexOf(m); if (k >= 0) h.length = k + 1; else h.push(m); }
    h.pop(); return (F.truoc || []).concat(h);
  }
  function jump(i) {
    stopTimers(); chiDan = true; cho = false;
    const prev = S.screen, dir = i < step ? 'back' : 'fwd';
    step = Math.max(0, Math.min(N - 1, i)); sub = 0; S = preset(step); hist = lichSu(step); dongBoKho();
    drawModal(); drawSheet(); drawScreen(prev === S.screen ? null : dir); refreshList(); goal(); panels();
  }
  /* Xem tự do: vào thẳng màn đầu của một tính năng, không chỉ dẫn. Lệnh đã tạo vẫn giữ trạng thái chờ duyệt */
  function vao(id) {
    const vaiCu = vai; stopTimers(); setFlow(id); if (F.xetLenh) { chonXet(); dongBoKho(); }
    const i = F.vao ?? F.steps.findIndex((_, n) => { const p = preset(n); return p.sheet === 'lephi' || !NGA_RE.includes(p.screen); });
    const cu = S.screen;
    S = preset(i); hist = lichSu(i);
    drawModal(); drawSheet(); drawScreen(cu === S.screen ? null : 'fwd'); refreshList(); oNhap(); panels(); if (vai !== vaiCu) lopVai();
  }
  /* ---------- Đổi vai: nói rõ người xem vừa chuyển sang điện thoại của ai ---------- */
  let vaiT;
  function lopVai() {
    if (cungDv().length < 2) return;
    const v = VAI[vai], l = $('#vai-layer'); clearTimeout(vaiT);
    l.innerHTML = `<button type="button" class="doi-vai ${v.mau}" data-ctl="vai-x"><i>${v.chu}</i><small>Đang chuyển sang điện thoại của</small><b>${v.ten}</b><span>${v.nguoi}</span><p>${v.viec}</p></button>`;
    vaiT = setTimeout(dongVai, 2200);
  }
  function dongVai() { clearTimeout(vaiT); const c = $('#vai-layer').firstElementChild; if (!c) return; c.classList.add('di'); setTimeout(() => c.remove(), reduced.matches ? 0 : 320); }
  /* Sang điện thoại của vai khác, mở ở màn đầu của vai đó, chưa chọn luồng */
  function sangVai(v) { const cu = vai; setFlow(DS_VAI[v][0][1][0]); if (mode === 'free') { open('free'); } else open('flow', 0, true); if (v !== cu) lopVai(); }
  /* Đăng nhập, đăng xuất: vẫn là một người trên một máy, vào thẳng màn đích, không hiện lớp chuyển vai */
  function doiMay(v, man, dir, truoc = []) {
    stopTimers(); setFlow(DS_VAI[v][0][1][0]);
    if (mode === 'flow') { cho = true; chiDan = false; step = 0; datSang(false); }
    S = Object.assign(blank(), { screen: S.screen }); go(man, dir, true); hist = truoc; ghiDuongDan(); oNhap(); goal(); panels();
  }
  const cungDv = () => Object.keys(VAI).filter(v => VAI[v].dv === VAI[vai].dv);
  /* Mỗi vai là một mục trong khung dịch vụ, các luồng của vai nằm ngay dưới. Bấm tên vai thì về trang chủ của vai đó */
  const mucVai = v => ctl('vai-' + v, 'mv ' + VAI[v].mau, `<i>${VAI[v].chu}</i><b>${VAI[v].ten}</b>${v === vai ? '<em>Đang xem</em>' : ''}`, v === vai ? 'aria-current="true"' : '');

  /* ---------- Bấm trực tiếp trên điện thoại: tìm xem đang ở luồng nào, bước nào ---------- */
  const NGA_RE = ['home', 'services', 'dichvuthue', 'loaithue'];
  function luongCua() {
    const c = S.screen;
    if (vai !== 'lap') return VAI[vai].luong(S, flowId);
    if (['tracuu', 'chitietgd', 'luutep'].includes(c)) return flowId.startsWith('chung-tu') ? flowId : 'chung-tu';
    if (S.sheet === 'lephi') return flowId.startsWith('truoc-ba') ? flowId : 'truoc-ba-xe';
    if (NGA_RE.includes(c)) return null;
    if (c === 'timloai') return flowId.startsWith('tim-') ? flowId : 'tim-noi-dia';
    const tim = c === 'tim' || c === 'mot' || S.tuTim;
    return S.kind === 'noidia' ? (tim ? 'tim-noi-dia' : 'thue') : (tim ? 'tim-' : 'truoc-ba-') + S.kind;
  }
  /* Những gì quyết định bước kế tiếp. Tài khoản nguồn, bộ lọc, ngày cụ thể khác đi thì gợi ý vẫn nối tiếp được. Trùng với một bước thì chỉ dẫn nối tiếp được */
  function dauVet(s, mas) {
    const v = [s.screen, s.sheet, s.modal], loc = l => Object.values(l).join('|');
    if (['danhsach', 'mot', 'xacnhan', 'thanhcong'].includes(s.screen)) v.push(s.kind, s.picked.slice().sort(), mas.map(m => !!s.ky[m]), s.screen === 'danhsach' ? s.q : '');
    if (s.screen === 'tim') v.push(s.kind, s.q, s.found);
    if (s.screen === 'tracuu') v.push(s.q, flowId === 'chung-tu' ? !!s.chon.length : s.chon.slice().sort());
    if (s.screen === 'luutep') v.push(s.fmt, s.tuMan);
    if (s.sheet === 'chitiet') v.push(s.target, s.tab);
    if (s.sheet === 'loaiky') v.push(s.target);
    if (s.sheet === 'nhapky') v.push(s.target, s.kyType, s.kyVal);
    if (s.sheet === 'taikhoan') v.push(s.accTmp);
    if (s.sheet === 'boloc') v.push(loc(s.locTmp));
    if (s.sheet === 'taixuong') v.push(s.fmt);
    if (/^[co]-/.test(s.screen)) v.push(s.lenh, s.lydo, s.otp, s.misa, s.cam, s.tai, s.o);
    return JSON.stringify(v);
  }
  function buocTrung() {
    const mas = preset(N - 1).picked, xong = ['thanhcong'].includes(S.screen);
    if (!xong && mas.some(m => dangCho().includes(m))) return -1;
    const v = dauVet(S, mas), l = F.steps.map((_, i) => i).filter(i => dauVet(preset(i), mas) === v);
    return l.find(i => i >= step) ?? l[0] ?? -1;
  }
  function buocGan() {
    const l = F.steps.map((_, i) => i), p = l.map(i => preset(i));
    return l.find(i => i >= step && p[i].screen === S.screen && p[i].sheet === S.sheet) ?? l.find(i => p[i].screen === S.screen && p[i].sheet === S.sheet) ?? l.find(i => p[i].screen === S.screen) ?? step;
  }
  function dinhVi(giuTuDo) {
    const f = luongCua();
    if (f && f !== flowId) { setFlow(f); step = 0; }
    if (f && f !== xong) xong = null;
    const i = f || !cho ? buocTrung() : -1;
    cho = !f && (cho || i < 0); chiDan = !cho && i >= 0 && !giuTuDo; sub = 0;
    if (!cho) step = i >= 0 ? i : buocGan();
    /* Vừa đổi sang tab nhà đất: đang ở giữa bước nhập mã */
    if (S.screen === 'tim' && S.kind === 'dat' && !S.q && !giuTuDo) { step = 2; sub = 1; chiDan = true; }
    save(); ghiDuongDan(); oNhap(); goal(); panels();
  }
  /* Ô nhập chỉ khoá khi demo tự gõ hộ */
  function oNhap() {
    const d = dan(), c = $('#screens').lastElementChild;
    document.querySelectorAll('#device input:not([data-khoa]),#device textarea').forEach(e => { e.readOnly = d; e.tabIndex = d ? -1 : 0; });
    const tk = $('#loc-tk'); if (tk) tk.disabled = d;
    if (d) { document.activeElement?.blur?.(); if (S.screen === 'tim' && !S.q && !$('.kb', c)) c.insertAdjacentHTML('beforeend', BAN_PHIM); }
    else $('.kb', c)?.remove();
  }
  function advance() {
    if (mode !== 'flow') return;
    if (!chiDan) return dinhVi();
    if (++sub < F.steps[step].a.length) { goal(); return panels(); }
    sub = 0;
    /* Hết luồng thì không chen màn nào vào giữa. Màn vừa mở thuộc luồng sau thì chỉ dẫn nối luôn sang đó, không thì để người trình bày tự bấm */
    if (step === N - 1) {
      const f = luongCua(); if (!f || f === flowId) return dinhVi(true);
      setFlow(f); step = buocGan(); S = preset(step); hist = lichSu(step); save(); ghiDuongDan(); oNhap(); goal(); return panels();
    }
    step++; save(); goal(); panels();
  }
  const clearGoal = () => document.querySelectorAll('.goal').forEach(e => e.classList.remove('goal', 'goi-y'));
  /* Gợi ý chỉ hiện khi cần: nút chính của màn đã tự nổi bật nên chờ lâu hơn, chỗ khác chờ người xem kịp nhìn màn mới */
  const CHO_GOI_Y = { chinh: 4000, khac: 1100 };
  function goal() {
    clearGoal(); if (mode !== 'flow') return;
    if (cho) return;
    if (!chiDan) return;
    /* Màn kết quả: không có gì phải bấm */
    if (!F.steps[step].a.length) return;
    const t = findGoal(); if (!t) return;
    t.classList.add('goal'); if (!sang) return;
    after(t.matches('.cta') ? CHO_GOI_Y.chinh : CHO_GOI_Y.khac, () => findGoal()?.classList.add('goi-y'));
    after(F.steps[step].cham || 360, () => {
      const g = findGoal(); if (!g) return;
      const sc = g.closest('.scroll, .sh-scroll'); if (!sc) return;
      const r = g.getBoundingClientRect(), b = sc.getBoundingClientRect(), k = b.height / sc.clientHeight || 1;
      const bot = $('.bar, .nav', sc.parentElement); const lim = bot && sc.classList.contains('scroll') ? bot.getBoundingClientRect().top : b.bottom;
      const up = b.top + 110 * k, lo = lim - 40 * k;
      if (r.bottom > lo) sc.scrollBy({ top: (r.bottom - lo) / k + 40, behavior: reduced.matches ? 'auto' : 'smooth' });
      else if (r.top < up) sc.scrollBy({ top: (r.top - up) / k - 40, behavior: reduced.matches ? 'auto' : 'smooth' });
    });
  }
  function findGoal() {
    let a = F.steps[step].a[sub]; if (a === 'cx') a = 'cx-' + kho.xet;
    const root = S.modal ? $('#modal-layer .modal') : S.sheet ? $('#sheet-layer .sheet') : $('#screens').lastElementChild;
    return root && $(`[data-act="${a}"]`, root);
  }
  function nudge() {
    const g = $('.goal'); if (!g) return;
    g.classList.remove('nudge'); g.offsetWidth; g.classList.add('nudge', 'goi-y');
  }

  /* ---------- Khung ngoài ---------- */
  let toastT;
  function toast(t, ok) { const e = $('#toast'); e.innerHTML = (ok ? I.xong : '') + t; e.className = ok ? 'on ok' : 'on'; clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('on'), 1800); }
  const ctl = (a, cls, t, x = '') => `<button type="button" data-ctl="${a}" class="${cls}" ${x}>${t}</button>`;

  /* Luồng đã xem tới bước cuối: đánh dấu trong danh sách, để người trình bày biết còn luồng nào */
  const daXem = new Set();
  const hetLuong = () => ketThuc() || (mode === 'flow' && S.screen === 'o-ht' ? 'mtk-ky-so' : null);
  const nhomVai = l => { const co = l.some(([, id]) => FLOWS[id]?.vai === 'duyet'); return co ? ['lap', 'duyet'].map(v => [v, l.filter(([, id]) => (FLOWS[id].vai || 'lap') === v)]) : [[null, l]]; };
  const phamVi = () => `<h2>Phạm vi xem tự do</h2><div class="pv">${PHAM_VI.map(([t, l]) => `<section><h3>${t}${l ? '' : '<em>Sắp có</em>'}</h3>${nhomVai(l).map(([v, m]) => `${v ? mucVai(v) : ''}<ul class="luong">${m.map(([x, id]) => `<li>${ctl('vao-' + id, '', `<b>${x}</b>${I.right}`)}</li>`).join('')}</ul>`).join('')}</section>`).join('')}</div><p class="note">Các dịch vụ khác có hiện trong app nhưng chưa mở được.</p>${nutTiep()}`;
  const pager = () => `<div class="pager">${ctl('prev', 'pg', I.back, `aria-label="Bước trước" title="Bước trước (phím ←)" ${step ? '' : 'disabled'}`)}${ctl('next', 'pg', I.right, `aria-label="Bước tiếp" title="Bước tiếp (phím →)" ${step < N - 1 ? '' : 'disabled'}`)}</div>`;
  /* Bốn luồng con của Nộp thuế. Luồng đang xem mở ra các chặng theo mạch */
  const dsLuong = () => cungDv().map(v => `${cungDv().length > 1 ? mucVai(v) : ''}<ul class="luong">${DS_VAI[v].map(([t, l]) => {
    const on = !cho && l.includes(flowId), qua = l.some(id => daXem.has(id));
    return `<li class="${on ? 'on' : ''}">${ctl('luong-' + l[0], '', `<b>${t}</b>${qua ? '<em class="qua">Đã xem</em>' : ''}${I.right}`, on ? 'aria-current="true"' : '')}${on ? `${l.length > 1 ? `<div class="loai" role="group" aria-label="Loại">${l.map(id => ctl('luong-' + id, '', FLOWS[id].loai, `aria-pressed="${id === flowId}"`)).join('')}</div>` : ''}` : ''}</li>`;
  }).join('')}</ul>`).join('');
  /* Làm xong phần của một vai khi đang tự bấm: đưa sẵn nút sang vai kế tiếp */
  const nutTiep = () => {
    if (mode !== 'flow') return S.screen === 'thanhcong' ? ctl('vai-duyet', 'p tiep-vai', 'Chuyển sang ' + VAI.duyet.ten.toLowerCase()) : '';
    const k = KE_TIEP[ketThuc() || xong]; return k ? ctl(k.di[0], 'p tiep-vai', k.di[1]) : '';
  };
  /* Nộp thuế trình bày liền mạch: hết một luồng thì hiện thẻ dẫn sang luồng kế, bấm ra ngoài thẻ để ở lại màn đang xem.
     Mở tài khoản không có thẻ này */
  const ketThuc = () => mode !== 'flow' || VAI[vai].dv !== 'thue' ? null
    : S.screen === 'thanhcong' ? luongCua() : S.screen === 'c-kq' ? 'duyet' : S.screen === 'c-nk' && S.vuaTuChoi ? 'tuchoi'
    : S.tepXong && ['tracuu', 'chitietgd'].includes(S.screen) ? luongCua() : null;
  function henKet() {
    const f = ketThuc(); if (!f || !KE_TIEP[f]) return;
    if (xong !== f) { xong = f; daKet = false; }
    if (daKet || S.sheet || S.modal) return;
    after(S.tepXong ? 1900 : 3200, () => { if (daKet || S.sheet || S.modal || ketThuc() !== f) return; daKet = true; menu(false); veKet(KE_TIEP[f]); });
  }
  function veKet(k) {
    clearGoal();
    $('#end-layer').innerHTML = `<div class="end" data-ctl="ket-x"><div role="dialog" aria-label="${k.h}" data-ctl="ket-giu"><h2>${k.h}</h2><p>${k.p}</p>${ctl(k.di[0], 'p', k.di[1])}${k.phu ? ctl(k.phu[0], 's', k.phu[1]) : ''}</div></div>`;
  }
  /* Phần hướng dẫn: đang ở đâu, điều cần để ý, bấm gì tiếp. Số bước và nút lùi, tới nằm cùng một hàng cố định, chữ dài ngắn không làm nút nhảy chỗ */
  const thanhChang = () => `<div class="b-tc">${F.groups.map(([t, a, b]) => `<button type="button" data-ctl="step-${a}" style="flex:${b - a + 1}" title="${t}" aria-label="Tới phần ${t}"><i style="width:${Math.max(0, Math.min(1, (step - a + 1) / (b - a + 1))) * 100}%"></i></button>`).join('')}</div>`;
  const theBuoc = () => { const s = F.steps[step]; return `<div class="b-hd"><p class="count">Bước ${step + 1}/${N}</p>${pager()}</div>${thanhChang()}<div class="now" aria-live="polite"><h2>${s.t}</h2><p class="note">${s.d}</p>${s.h.length ? `<p class="todo">${s.h[Math.min(sub, s.h.length - 1)]}</p>` : ''}</div>`; };
  const thePhai = duoi => thePhai0(duoi) + nutTiep();
  const thePhai0 = duoi => cho ? `<div class="now"><h2>Chọn việc cần làm</h2><p class="note">Bấm thẳng trên điện thoại, hoặc chọn một luồng ${duoi ? 'bên dưới' : 'ở trên'}.</p></div>`
    : chiDan ? theBuoc()
    : `<div class="now"><h2>Đang tự thao tác</h2><p class="note">Cứ bấm tiếp như trong app thật.</p></div>${ctl('dan', 'gd-copy', 'Quay lại chỉ dẫn')}`;
  function panels() {
    const flow = mode === 'flow', het = hetLuong();
    if (het) daXem.add(het); if (flow && !cho && chiDan && step === N - 1) daXem.add(flowId);
    /* Bản web: mọi nội dung nằm một bên điện thoại. Trên là điều hướng, dưới là việc cần làm ở màn đang xem */
    const cu = $('#left .b-ds')?.scrollTop || 0;
    $('#left').innerHTML = `<div class="b-hd">${ctl('overview', 'up', I.back + 'Tổng quan')}${ctl('restart', 'q', 'Bắt đầu lại')}</div><h1>${flow ? DICH_VU_DEMO[VAI[vai].dv].ten : 'Xem tự do'}</h1>${flow ? `<div class="b-ds">${dsLuong()}</div>` : '<p class="note">Bấm tuỳ ý như trong app thật.</p>'}`;
    $('#ben').className = flow ? '' : 'tu-do';
    const tab = $('#demo-tab'); const tenTab = !flow && vai === 'motk' ? 'Xem tự do' : VAI[vai].ten; tab.innerHTML = het && flow ? 'Đã xong' : tenTab; tab.className = het && flow ? 'het' : VAI[vai].mau;
    tab.setAttribute('aria-label', het && flow ? 'Đã xong luồng. Mở bảng điều hướng demo' : `Mở bảng điều hướng demo, đang xem ${tenTab}`);
    const r = $('#right'), tiep = nutTiep(), kind = flow ? 'flow' : 'free' + vai + tiep;
    tab.classList.toggle('bao', !!tiep); if (tiep && !flow && isPhone() && tab.dataset.da !== S.screen) { tab.dataset.da = S.screen; after(900, () => toast('Bấm nút ở mép phải để sang vai kế tiếp')); }
    if (flow || r.dataset.kind !== kind) r.innerHTML = flow ? thePhai() : phamVi();
    r.dataset.kind = kind;
    /* Màn thấp: danh sách luồng tự cuộn, hướng dẫn luôn đứng yên ở dưới */
    const L = $('#left .b-ds'), dx = L && $('.luong>.on', L);
    if (L) { L.scrollTop = cu; if (dx && L.scrollHeight > L.clientHeight + 2) { const o = dx.getBoundingClientRect(), k = L.getBoundingClientRect(); if (o.bottom > k.bottom) L.scrollTop += o.bottom - k.bottom + 8; else if (o.top < k.top) L.scrollTop -= k.top - o.top + 8; } }
    henKet();
  }
  function menu(open) {
    const m = $('#demo-menu'); m.classList.toggle('open', open);
    if (!open) { m.innerHTML = ''; return; }
    /* Cùng thứ tự với bản web: thoát và làm lại, đang ở bước nào, rồi tới các luồng để chuyển nhanh */
    const flow = mode === 'flow';
    m.innerHTML = `<div class="shade on" data-ctl="menu-x"></div><div class="dm" role="dialog" aria-label="Điều hướng demo"><div class="dm-h"><div class="grip"></div><div class="b-hd">${ctl('overview', 'up', I.back + 'Tổng quan')}${ctl('restart', 'q', 'Bắt đầu lại')}${ctl('menu-x', 'ic', I.close, 'aria-label="Đóng"')}</div></div>
      <h1>${flow ? DICH_VU_DEMO[VAI[vai].dv].ten : 'Xem tự do'}</h1>${flow ? `<div class="dm-n">${thePhai(true)}</div>${dsLuong()}` : `<p class="note">Bấm tuỳ ý như trong app thật, hoặc vào nhanh một phần.</p>${phamVi()}`}</div>`;
  }

  function overview() {
    $('#overview').innerHTML = `<div class="ov"><header><img src="assets/icon-biz6-180.png" width="56" height="56" alt=""><h1>PVConnect BIZ</h1><p>Bản demo tương tác trên điện thoại, dành cho đội dự án đánh giá trải nghiệm của khách hàng doanh nghiệp.</p>${window.bizGuide?.standalone ? '' : ctl('guide', 'get', I.down + 'Tải về máy để xem toàn màn hình')}</header>
      <section class="entries" aria-label="Chọn cách xem">
        ${ctl('nop-thue', 'entry main', '<b>Nộp thuế</b><span>Kế toán tạo lệnh, người duyệt phê duyệt hoặc từ chối.</span><em>Bắt đầu</em>')}
        ${ctl('mo-tai-khoan', 'entry', '<b>Mở tài khoản</b><span>Một người nộp hồ sơ, định danh và ký số hợp đồng.</span><em>Bắt đầu</em>')}
        ${ctl('free', 'entry', '<b>Xem tự do</b><span>Bấm tuỳ ý trong cả hai dịch vụ, không có chỉ dẫn.</span><em>Mở app</em>')}
      </section>
      <section class="guide web"><h2>Cách xem</h2><p>Bấm trực tiếp vào điện thoại như trong app thật.<br>Muốn được chỉ từng bước thì chọn một luồng ở bên cạnh.<br>Nộp thuế có hai người dùng, mỗi người một điện thoại. Đổi người trong khung Nộp thuế.<br>Mở đường dẫn này trên điện thoại để xem app chiếm trọn trang.</p></section>
      <footer>Tên công ty, số tài khoản và số tiền trong demo là minh hoạ. Phần App Store và app MISA eSign là mô phỏng.</footer></div>`;
  }

  /* ---------- Điều hướng ngoài: mỗi cách xem một đường dẫn ---------- */
  const route = () => { const h = location.hash.slice(1); if (h === 'xem-tu-do') return ['free']; const v = h === 'mo-tai-khoan-dai-dien' ? 'motk' : Object.keys(VAI).find(k => VAI[k].hash === h); if (v) return ['flow', null, v]; const id = h.replace(/^luong-/, ''); return h.startsWith('luong-') && FLOWS[id] ? ['flow', id] : [null]; };
  const hashOf = m => m === 'flow' ? (cho ? '#' + VAI[vai].hash : '#luong-' + flowId) : m === 'free' ? '#xem-tu-do' : '#tong-quan';
  const save = () => { try { sessionStorage.setItem('biz-step', flowId + ':' + step); } catch { /* bỏ qua */ } };
  const ghiDuongDan = () => { try { history.replaceState(null, '', hashOf(mode)); } catch { /* bỏ qua */ } };
  let giuXet = false;
  function open(m, at = 0, chuaChon = false, goiY = true) {
    stopTimers(); menu(false); mode = m; cho = chuaChon; chiDan = !cho; xong = null; daKet = false; datSang(m === 'flow' && !cho && goiY); hist = [];
    $('#overview').hidden = !!m; $('#stage').hidden = !m; document.body.dataset.mode = m || 'overview';
    if (location.hash !== hashOf(m)) try { location.hash = hashOf(m); } catch { /* bỏ qua */ }
    scrollTo(0, 0);
    if (!m) return overview();
    $('#screens').innerHTML = ''; $('#sheet-layer').innerHTML = ''; $('#sheet-layer').classList.remove('open'); $('#screens').inert = false;
    fit();
    if (cho) { step = 0; S = blank(); S.screen = VAI[vai].man; drawModal(); drawScreen(); oNhap(); goal(); panels(); }
    else if (m === 'flow') { step = 0; if (F.xetLenh && !giuXet) chonXet(); giuXet = false; jump(at); save(); if (isPhone() && !at && goiY && vai !== 'duyet') after(500, () => toast('Cứ bấm như app thật, demo gợi ý khi cần')); }
    else { S = blank(); S.screen = VAI[vai].man; drawModal(); drawScreen(); panels(); }
  }
  function fit() {
    const w = $('#device-wrap');
    const k = isPhone() ? 1 : Math.max(.6, Math.min(1.15, (innerHeight - 64) / 836));
    w.style.setProperty('--k', k); $('#stage').style.setProperty('--k', k);
    /* Máy hẹp hơn 360: thu nhỏ đều cả giao diện thay vì để chữ chèn nhau */
    $('#device').style.zoom = isPhone() && innerWidth < 360 ? innerWidth / 360 : '';
  }

  /* Vuốt banner Trang chủ sang hai bên, bằng ngón tay hoặc kéo chuột */
  let vuot = null;
  const datRay = (r, vt, muot) => { r.style.transition = muot ? 'transform .34s cubic-bezier(.32,.72,0,1)' : 'none'; r.style.transform = `translateX(${vt * -100}%)`; };
  document.addEventListener('pointerdown', e => {
    const h = e.target.closest?.('.hero[data-bn]'); if (!h || busy || (e.pointerType === 'mouse' && e.button)) return;
    const r = $('.ray', h), m = h.dataset.bn; datRay(r, BN[m] + 1);
    vuot = { h, r, m, id: e.pointerId, x: e.clientX, y: e.clientY, w: h.getBoundingClientRect().width, d: 0, ngang: false, luc: performance.now() };
  });
  document.addEventListener('pointermove', e => {
    if (!vuot || e.pointerId !== vuot.id) return; const d = e.clientX - vuot.x;
    if (!vuot.ngang) { if (Math.abs(e.clientY - vuot.y) > 10 && Math.abs(e.clientY - vuot.y) > Math.abs(d)) { vuot = null; return; } if (Math.abs(d) < 6) return; vuot.ngang = true; }
    vuot.d = Math.max(-1, Math.min(1, d / vuot.w)); datRay(vuot.r, BN[vuot.m] + 1 - vuot.d);
  });
  const thaBn = () => {
    if (!vuot) return; const { h, r, m, d, luc } = vuot; vuot = null; if (!d) return;
    const qua = Math.abs(d) > .22 || (Math.abs(d) > .05 && performance.now() - luc < 260) ? -Math.sign(d) : 0, vt = BN[m] + 1 + qua;
    BN[m] = (BN[m] + qua + 4) % 4; datRay(r, vt, true);
    h.parentElement.querySelectorAll('.dots i').forEach((i, n) => i.classList.toggle('on', n === BN[m]));
  };
  addEventListener('pointerup', thaBn); addEventListener('pointercancel', thaBn);

  /* Vuốt tấm trượt xuống để đóng, như app thật */
  let keo = null;
  document.addEventListener('pointerdown', e => {
    const t = e.target.closest('#sheet-layer.open .sheet,#demo-menu .dm'); if (!t || busy || !e.target.closest('.grab,.sh-head,.dm-h,h1') || e.target.closest('button')) return;
    keo = { t, y: e.clientY, d: 0, luc: performance.now(), k: t.getBoundingClientRect().height / t.offsetHeight || 1 };
  });
  document.addEventListener('pointermove', e => {
    if (!keo) return; keo.d = Math.max(0, (e.clientY - keo.y) / keo.k); if (keo.d > 3) { keo.t.style.transition = 'none'; keo.t.style.transform = `translateY(${keo.d}px)`; $('.shade', keo.t.parentElement).style.opacity = Math.max(.1, 1 - keo.d / keo.t.offsetHeight); }
  });
  const thaKeo = () => {
    if (!keo) return; const { t, d, luc } = keo; keo = null; const nhanh = d / (performance.now() - luc) > .5;
    t.style.transition = ''; t.offsetHeight; const nut = $('[data-act="close"].ic,[data-ctl="menu-x"].ic', t);
    if (nut && (d > t.offsetHeight * .3 || (nhanh && d > 24))) { nut.click(); if (S.sheet) t.style.transform = ''; } else t.style.transform = '';
    const s = t.parentElement && $('.shade', t.parentElement); if (s) s.style.opacity = '';
  };
  addEventListener('pointerup', thaKeo); addEventListener('pointercancel', thaKeo);

  /* ---------- Sự kiện ---------- */
  document.addEventListener('click', e => {
    const c = e.target.closest('[data-ctl]');
    if (c) {
      if (c.disabled) return;
      const a = c.dataset.ctl;
      if (a === 'vai-x') return dongVai();
      if (a === 'ket-giu') return;
      if (a === 'ket-x') return dongKet();
      /* Đi tiếp theo mạch: đang tự bấm thì giữ nguyên cách tự bấm, không bật gợi ý */
      if (a.startsWith('ke-')) { const cu = vai, g = sang; setFlow(a.slice(3)); open('flow', 0, false, g); if (vai !== cu) lopVai(); return; }
      if (a === 'nop-thue' || a === 'mo-tai-khoan') { setFlow(a === 'nop-thue' ? 'thue' : 'mtk-ho-so'); return open('flow', 0, true); }
      if (a.startsWith('vai-')) { const v = a.slice(4); menu(false); return sangVai(v); }
      if (a === 'dan') { datSang(true); menu(false); jump(step); return save(); }
      if (a.startsWith('luong-')) { const cu = vai; setFlow(a.slice(6)); open('flow'); if (vai !== cu) lopVai(); return; }
      if (a.startsWith('vao-')) { menu(false); return vao(a.slice(4)); }
      if (a === 'free') { setFlow(TU_DO); return open('free'); }
      if (a === 'overview') return open(null);
      if (a === 'restart') { if (mode === 'free') setFlow(TU_DO); if (cho || mode === 'free') kho = khoMoi(); else giuXet = true; return open(mode, 0, cho); }
      if (a === 'menu') return menu(true);
      if (a === 'menu-x') return menu(false);
      if (a === 'guide') return window.bizGuide.show();
      menu(false); datSang(true);
      jump(a === 'prev' ? step - 1 : a === 'next' ? step + 1 : +a.slice(5)); return save();
    }
    const t = e.target.closest('#device [data-act]');
    if (!mode || busy) return;
    if (mode === 'flow' && !(chiDan && t?.classList.contains('goal'))) {
      if (!t) return e.target.closest('#device') && nudge();
      if (t.disabled) return;
      const a = t.dataset.act, go1 = ['search', 'tim-q', 'ngay'].includes(a) || /^loc-(tu|den|st|sd)$/.test(a);
      stopTimers(); chiDan = false; oNhap();
      if (act(a, t) !== false) dinhVi(go1);
      return;
    }
    if (!t || t.disabled) return;
    if (act(t.dataset.act, t) !== false) advance();
  });
  document.addEventListener('input', e => {
    if (e.target.id === 'q') { S.q = e.target.value; S.found = false; refreshList(); }
    if (e.target.id === 'loc-tk') S.locTmp.tk = e.target.value; else if (e.target.id.startsWith('loc-')) setLoc(e.target.id.slice(4), e.target.value);
    if (e.target.id === 'kyv') setKy(e.target.value);
    if (e.target.id === 'lydo') window.nhapLyDo(e.target.value);
  });
  /* Khối nút cuối màn: không đè lên nội dung nào thì bỏ nền trắng và bóng, liền với nền màn */
  function lienNen() {
    const el = $('#screens').lastElementChild, b = el && $(':scope > .bar', el), c = b && $(':scope > .scroll', el); if (!c) return;
    const day = Math.max(0, ...[...c.children].filter(x => getComputedStyle(x).position !== 'absolute').map(x => x.offsetTop + x.offsetHeight)) - c.scrollTop;
    b.classList.toggle('lien', day <= b.offsetTop + 1);
  }
  new MutationObserver(() => requestAnimationFrame(lienNen)).observe($('#screens'), { childList: true, subtree: true });
  addEventListener('resize', lienNen);
  document.addEventListener('scroll', e => {
    if (!e.target.classList?.contains('scroll') || laTep(S.screen) || e.target.parentElement !== $('#screens').lastElementChild) return;
    const c = e.target, y = c.scrollTop; lienNen();
    /* Trạng thái cuộn theo Figma Homepage, Screen State. Trang chủ: khối tài khoản cách header 8px thì header có nền, số dư bị che thì header hiện tài khoản */
    if (S.screen === 'home' || S.screen === 'c-home') {
      const h = $('.hh', c.parentElement), cach = $('.balance', c).offsetTop - y - h.offsetHeight;
      h.classList.toggle('nen', cach <= 8); return h.classList.toggle('tk', cach <= -48);
    }
    /* Dịch vụ: tiêu đề lớn trôi hết thì thu thành tiêu đề nhỏ trên header */
    if (S.screen === 'services') { const h = $('.dvh', c.parentElement), t = $('h1', c); return h.classList.toggle('gon', t.offsetTop + t.offsetHeight - y <= h.offsetHeight); }
    e.target.classList.toggle('da-cuon', y > 8);
    $('#statusbar').className = y > 8 ? 'solid' + (['thanhcong', 'c-kq', 'o-intro', 'o-login'].includes(S.screen) ? ' mo' : '') : '';
  }, true);
  document.addEventListener('focusin', e => e.target.id === 'q' && refreshSearch());
  document.addEventListener('focusout', e => e.target.id === 'q' && refreshSearch());
  const refreshSearch = () => setTimeout(() => $('.search')?.classList.toggle('act', !!S.q || document.activeElement?.id === 'q'));
  document.addEventListener('keydown', e => {
    if (e.target.id === 'q' && e.key === 'Enter' && S.screen === 'tim' && S.q.trim()) { act('tim-go'); return mode === 'flow' && dinhVi(); }
    if (e.target.id === 'kyv' && e.key === 'Enter') return $('[data-act="ky-ok"]')?.click();
    if (e.key === 'Escape') { if ($('#demo-menu').classList.contains('open')) return menu(false); if (!dan() && S.sheet) { sheet(null); return mode === 'flow' && dinhVi(); } }
    if (mode !== 'flow' || cho || busy || isPhone() || e.target.matches('input,select,textarea')) return;
    if (e.key === 'ArrowRight' && step < N - 1) { datSang(true); jump(step + 1); save(); }
    if (e.key === 'ArrowLeft' && step) { datSang(true); jump(step - 1); save(); }
  });
  addEventListener('hashchange', () => { const [m, id, v] = route(); const h = m === 'flow' && !id; if (m === mode && (m !== 'flow' || (h ? cho && v === vai : !cho && id === flowId))) return; const cu = vai; if (id) setFlow(id); else if (v) setFlow(DS_VAI[v][0][1][0]); else if (m === 'free') setFlow(TU_DO); open(m, 0, h); if (m && vai !== cu && mode === 'flow') lopVai(); });
  addEventListener('resize', fit);

  if (!framed && location.protocol.startsWith('http')) { const l = document.createElement('link'); l.rel = 'manifest'; l.href = 'manifest.json'; document.head.append(l); }
  const X = { $, I, btn, pic, banner, chamBn, field, block, head, shHead, option, money, esc, item, kyOf, NHOM_THUE, noiDungThue, THU_NSNN, nguoiNop, SCREENS, SHEETS, MODALS, THEM, go, sheet, act, back, after, advance, toast, drawScreen, drawSheet, drawModal, refreshList, dan, timLenh, searchBox, phim, loaiOf, TRONG, get S() { return S; }, get kho() { return kho; }, get hist() { return hist; }, set hist(v) { hist = v; }, get flowId() { return flowId; }, get F() { return F; }, get mode() { return mode; }, get busy() { return busy; }, set busy(v) { busy = v; }, coDan: () => sang && dan(), sangVai: v => sangVai(v), doiMay, lopVai, typeIn };
  MO_RONG.forEach(f => f(X));
  const [first, fid, fv] = route(); if (first === 'free') setFlow(TU_DO); else if (fid) setFlow(fid); else if (fv) setFlow(DS_VAI[fv][0][1][0]);
  let at = 0; try { const [i, n] = (sessionStorage.getItem('biz-step') || '').split(':'); if (i === flowId) at = +n || 0; } catch { /* bỏ qua */ }
  open(first, first === 'flow' ? at : 0, first === 'flow' && !fid);
  window.__demo = { vao, get S() { return S; }, get busy() { return busy; }, get step() { return step; }, get flow() { return flowId; }, get goals() { return F.steps[step].a; }, get mode() { return mode; }, get dan() { return chiDan; }, get cho() { return cho; }, get kho() { return kho; }, get vai() { return vai; }, preset };
})();

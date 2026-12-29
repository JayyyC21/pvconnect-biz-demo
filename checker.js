/* Người duyệt (Checker): phê duyệt và từ chối lệnh nộp thuế. Màn theo Figma "Prototype", hàng Checker. */

/* Lệnh mẫu có sẵn trong danh sách chờ duyệt và nhật ký */
const KHOAN_MAU = [
  { ma: 'JF24684311', ky: '04/2026', no: 200000000 },
  { ma: 'JF24684327', ky: '04/2026', no: 100000000 },
  { ma: 'JF24684402', ky: '15/05/26', no: 100000000, loai: 'xe', toKhai: '6789A38131855', soMay: '6789A38131855', soKhung: '33333DSDS855', dacDiem: 'Moto 2 bánh, nhãn hiệu Honda, BKS 29K 999.12' },
  { ma: 'JF24684419', ky: '04/2026', no: 150000000 },
  { ma: 'JF24684433', ky: '14/05/26', no: 100000000, loai: 'dat', hoSo: '2312312298', chuyenNhuong: '31231231217AA', thua: '2A7', banDo: '231311AA', han: '20/10/2026' },
  { ma: 'JF24684450', ky: '03/2026', no: 120000000 }
].map(k => ({ chuong: '246', muc: '6789', ...k }));
const DUNG_CHUNG = {};
const DS_KHAC = {}; // danh sách có ô tìm kiếm của phần mở rộng
const khoMoi = () => ({
  dem: 0, xet: null,
  lenh: [
    { id: 'FT123456541', kind: 'noidia', khoan: ['JF24684311', 'JF24684327'], acc: 0, tt: 'cho', nhom: 'Hôm nay', luc: '09:12 - 20/05/2026', mau: 1 },
    { id: 'FT123455873', kind: 'xe', khoan: ['JF24684402'], acc: 0, tt: 'motphan', nhom: '18/05/2026', luc: '15:40 - 18/05/2026' },
    { id: 'FT123455811', kind: 'noidia', khoan: ['JF24684419'], acc: 1, tt: 'cho', nhom: '18/05/2026', luc: '10:05 - 18/05/2026' },
    { id: 'FT123455204', kind: 'dat', khoan: ['JF24684433'], acc: 0, tt: 'tuchoi', nhom: '15/05/2026', luc: '14:22 - 15/05/2026' },
    { id: 'FT123455168', kind: 'noidia', khoan: ['JF24684450'], acc: 0, tt: 'duyet', nhom: '15/05/2026', luc: '08:47 - 15/05/2026' }
  ]
});
const TRANG_THAI = { cho: ['ĐANG CHỜ DUYỆT', 'cam'], motphan: ['ĐÃ DUYỆT MỘT PHẦN', 'lam'], tuchoi: ['TỪ CHỐI', 'do'], duyet: ['DUYỆT THÀNH CÔNG', 'luc'] };
const LY_DO = 'Kỳ thuế chưa khớp với tờ khai, đề nghị kiểm tra và tạo lại lệnh.';
const QUAN_LY = [['Thanh toán thuế'], ['Tài khoản trung tâm'], ['Nạp tiền điện thoại'], ['Mở tài khoản tiền gửi'], ['Chuyển khoản trong PVcomBank'], ['Chuyển khoản liên ngân hàng'], ['Chuyển tiền định kỳ'],
  ['Chuyển tiền theo lô', 'chuyen'], ['Chuyển tiền quốc tế', 'quocte'], ['Thanh toán hoá đơn', 'hoadon'], ['Thanh toán hoá đơn định kỳ', 'hoadon'], ['Nộp thuế nội địa', 'thue'], ['Thanh toán lương', 'chuyen'], ['Tất toán tiền gửi', 'tiengui'], ['Cập nhật thông tin tiền gửi', 'tiengui'], ['Sao kê định kỳ', 'saokedk'], ['Mở tài khoản thanh toán', 'motk'], ['Nhận thông báo qua SMS', 'chuong'], ['Bán ngoại tệ', 'quocte']];

VAI.duyet.luong = (S, f) => {
  if (S.screen === 'c-tuchoi') return f.startsWith('tuchoi') ? f : 'tuchoi';
  return ['c-ct', 'c-otp', 'c-kq'].includes(S.screen) ? (S.screen === 'c-ct' && f.startsWith('tuchoi') ? f : 'duyet') : null;
};

/* ---------- Luồng ---------- */
const buocMoLenh = [
  { t: 'Trang chủ người duyệt', d: 'Các yêu cầu chờ duyệt nằm ngay trên trang chủ.', h: ['Bấm Xem tất cả'], a: ['c-xemtat'], st: { screen: 'c-home' } },
  { t: 'Quản lý phê duyệt', d: 'Yêu cầu được gom theo từng loại dịch vụ.', h: ['Bấm Thanh toán thuế'], a: ['ql-0'], st: { screen: 'c-ql' } },
  { t: 'Danh sách chờ duyệt', d: 'Lệnh kế toán vừa tạo nằm trên cùng.', h: ['Bấm vào lệnh cần duyệt'], a: ['cx'], st: { screen: 'c-ds' } }
];
FLOWS.duyet = {
  title: 'Phê duyệt lệnh', vai: 'duyet', vao: 2, xetLenh: [5, 'duyet'], ket: 'Lệnh đã duyệt. Kế toán thấy ngay chứng từ trong phần tra cứu.',
  groups: [['Tìm lệnh cần duyệt', 0, 2], ['Kiểm tra và phê duyệt', 3, 4], ['Kết quả', 5, 5]],
  steps: danhSo('PD', [...buocMoLenh,
    { t: 'Chi tiết giao dịch', d: 'Đủ thông tin để người duyệt đối chiếu trước khi quyết định.', h: ['Bấm Phê duyệt'], a: ['pheduyet'], cham: 1400, st: { screen: 'c-ct', lenh: 1 } },
    { t: 'Xác thực Smart OTP', d: 'Quét khuôn mặt xong, mã được điền sẵn và có hạn dùng.', h: ['Bấm Xác nhận'], a: ['otp-ok'], st: { screen: 'c-otp' } },
    { t: 'Phê duyệt thành công', d: 'Đến đây tiền mới thật sự được trích.', h: [], a: [], st: { screen: 'c-kq' } }])
};
const luongTuChoi = (ma, ok) => ({
  title: 'Từ chối lệnh', loai: ok ? 'Thành công' : 'Không thành công', vai: 'duyet', vao: 2, xetLenh: ok ? [5, 'tuchoi'] : [99, 'cho'],
  ket: ok ? 'Lệnh đã bị từ chối. Kế toán chọn lại được các khoản nộp để tạo lệnh mới.' : 'Hệ thống chưa ghi nhận, lệnh vẫn nằm trong danh sách chờ duyệt.',
  groups: [['Tìm lệnh cần duyệt', 0, 2], ['Kiểm tra và từ chối', 3, 4], ['Kết quả', 5, 5]],
  steps: danhSo(ma, [...buocMoLenh,
    { t: 'Chi tiết giao dịch', d: 'Từ chối nằm dưới Phê duyệt, tách rõ hai quyết định.', h: ['Bấm Từ chối'], a: ['tuchoi'], cham: 1400, st: { screen: 'c-ct', lenh: 1 } },
    { t: 'Lý do từ chối', d: 'Bắt buộc nhập lý do để kế toán biết cần sửa gì.', h: ['Bấm ô lý do', 'Bấm Xác nhận'], a: ['lydo', 'tc-ok'], st: { screen: 'c-tuchoi', lydo: '' } },
    ok ? { t: 'Đã từ chối', d: 'Lệnh chuyển sang nhật ký với trạng thái Từ chối.', h: [], a: [], st: { screen: 'c-nk', lydo: LY_DO } }
      : { t: 'Từ chối không thành công', d: 'Thông báo đỏ cho biết lệnh chưa thay đổi.', h: [], a: [], st: { screen: 'c-ds', lydo: LY_DO } }])
});
FLOWS.tuchoi = luongTuChoi('TC', true);
FLOWS['tuchoi-loi'] = luongTuChoi('TL', false);

/* ---------- Màn hình ---------- */
MO_RONG.push(X => {
  const { I, btn, pic, field, block, head, shHead, money, item, SCREENS, SHEETS, MODALS, THEM, go, sheet, after, advance, toast, drawModal } = X;
  const ico = (n, w = 24) => `<img src="assets/${n}.svg" width="${w}" height="${w}" alt="">`;
  const top = (t, r = '') => `<div class="topbar">${btn('back', 'ic', I.back, 'aria-label="Quay lại"')}<b>${t}</b>${r}</div>`;
  const tien = l => l.khoan.reduce((a, m) => a + item(m).no, 0);
  const lenh = () => X.timLenh(X.S.lenh);
  const tag = tt => `<em class="tag ${TRANG_THAI[tt][1]}">${TRANG_THAI[tt][0]}</em>`;
  const cho = () => X.kho.lenh.filter(l => l.tt === 'cho' || l.tt === 'motphan');
  const nav = on => `<nav class="nav phang">${[['c-nav-home', 'nav-home-on', 'nav-home-off', 'Trang chủ'], ['na', 'nav-dv2', 'nav-dv2', 'Dịch vụ'], ['c-nav-pd', 'nav-pd-on', 'nav-pd', 'Phê duyệt'], ['na', 'nav-tk2', 'nav-tk2', 'Tài khoản'], ['na', 'nav-cd2', 'nav-cd2', 'Cài đặt']]
    .map(([a, co, khong, t], i) => btn(a, i === on ? 'on' : '', (i === 0 ? pic(on === 0 ? 'nav-home-on' : 'nav-home', 24) : ico(i === on ? co : khong, 24)) + t)).join('')}</nav>`;
  const the = l => `<article class="gdc" data-act="cx-${l.id}"><div class="gdc-t"><button type="button" data-act="cx-${l.id}"><b>${TEN_LOAI[l.kind]}</b><span>${NOI_THU}</span></button></div>
    <p>Trạng thái${tag(l.tt)}</p><p>Mã giao dịch<b>${l.id}</b></p><p>Tổng số tiền nộp thuế<b>${money(tien(l))} VND</b></p></article>`;
  const ds = l => { const q = X.S.q.trim().toUpperCase(); l = l.filter(x => x.id.includes(q)); return l.length ? l.map((x, i) => `${i && l[i - 1].nhom === x.nhom ? '' : `<h4>${x.nhom}</h4>`}${the(x)}`).join('') : X.TRONG; };
  const khoan = (l, xem) => l.khoan.map(item).map(k => `<article class="item"><div class="it-top">${field(['Mã định danh khoản nộp', k.ma])}${xem ? btn('detail-' + k.ma, 'link', 'Xem chi tiết' + I.right) : ''}</div>
    <div class="gd-ct">${field(['Dư nợ cuối kỳ', money(k.no) + ' VND'])}${field(['Diễn giải', (k.loai ? 'Nộp lệ phí trước bạ - ' : 'Thanh toán thuế nội địa - ') + CONG_TY.ten])}</div></article>`).join('');

  Object.assign(DS_KHAC, { 'c-ds': () => ds(cho()), 'c-nk': () => ds(X.kho.lenh.filter(l => l.tt === 'duyet' || l.tt === 'tuchoi')) });
  Object.assign(SCREENS, {
    'c-home': () => `<div class="scroll home c-home"><div class="hero"></div><div class="hello-cho"></div><div class="dots hai"><i></i><i></i><i></i><i></i></div>
      <div class="balance"><span>**** **** ****</span><strong>**** **** <u>VND</u></strong><div>${btn('na', 'y', ico('pd-saoke') + 'Sao kê')}${btn('na', 'g', ico('pd-qr') + 'Mã QR')}</div></div>
      <div class="tat3">${[['sotp', 'Lấy mã<br>Smart OTP'], ['dinhdanh', 'Định danh<br>tài khoản'], ['sinhtrac', 'Thu thập<br>sinh trắc học']].map(([i, t]) => btn('na', '', `<i>${ico(i)}</i>${t}`)).join('')}</div>
      <h3 class="sec">Giao dịch chờ duyệt ${btn('c-xemtat', 'link', 'Xem tất cả')}</h3>
      <div class="menu cho3">${[['muiten', 'Chuyển khoản liên ngân hàng'], ['nganhang', 'Chuyển khoản trong PVcomBank'], ['vayl', 'Thanh toán lương']].map(([i, t]) => btn('na', '', `${ico(i, 20)}<span>${t}</span>${I.right}`)).join('')}</div>
      <div class="menu ic3">${[['hd1', 'Hướng dẫn sử dụng'], ['hd2', 'Đặt lịch hẹn giao dịch'], ['hd3', 'Tìm kiếm chi nhánh']].map(([i, t]) => btn('na', '', `${ico(i, 20)}<span>${t}</span>${I.right}`)).join('')}</div></div>
      <div class="hh">${btn('o-avatar', 'ava', '<img src="assets/avatar.png" width="40" height="40" alt="">', 'aria-label="Về màn đăng nhập"')}<div class="hh-t"><p class="c">Xin chào<b>${VAI.duyet.nguoi}</b></p><p class="d">**** **** ****<b>**** **** <u>VND</u></b></p></div>
        <div class="hh-a"><div class="c">${btn('na', 'rd', pic('tainghe', 24), 'aria-label="Hỗ trợ"')}${btn('na', 'rd', pic('chuong', 24) + '<em>99+</em>', 'aria-label="Thông báo"')}</div>
        <div class="d">${btn('na', 'rd v', ico('pd-saoke'), 'aria-label="Sao kê"')}${btn('na', 'rd', ico('pd-qr'), 'aria-label="Mã QR"')}</div></div></div>${nav(0)}`,

    'c-ql': () => `<div class="scroll ql"><div class="topbar">${btn('c-nhatky', 'link', 'Nhật ký phê duyệt')}</div><h1>Quản lý phê duyệt</h1><p class="lead mo">Yêu cầu sẽ tự động hết hạn phê duyệt sau 7 ngày kể từ ngày khởi tạo.</p>
      <h3 class="sec">Danh sách chờ duyệt</h3><div class="opts">${QUAN_LY.map(([t, i], n) => btn(n ? 'na' : 'ql-0', 'qlt', `<i>${i ? pic(i, 20) : ico('ql' + n, 20)}</i><span><b>${t}</b><small>Có ${n ? 12 : cho().length} yêu cầu chờ duyệt</small></span>${I.right}`)).join('')}</div></div>${nav(2)}`,

    'c-ds': () => `<div class="scroll tc">${top('Thanh toán thuế', btn('na', 'ic r', I.loc, 'aria-label="Bộ lọc"'))}${X.searchBox('search', 'Nhập mã giao dịch')}<div id="items">${DS_KHAC['c-ds']()}</div></div>`,
    'c-nk': () => `<div class="scroll tc">${top('Thanh toán thuế', btn('na', 'ic r', I.loc, 'aria-label="Bộ lọc"'))}${X.searchBox('search', 'Tìm kiếm tên, mã giao dịch')}<div id="items">${DS_KHAC['c-nk']()}</div></div>`,

    'c-ct': () => { const l = lenh(), mo = l.tt === 'cho' || l.tt === 'motphan'; return `<div class="scroll cf gdct">${top('Chi tiết giao dịch')}
      <p class="sum">Số tiền thuế cần thanh toán<strong>${money(tien(l))} <u>VND</u></strong></p>
      ${block('Thông tin người nộp thuế', X.nguoiNop(l.acc))}${block('Thông tin tài khoản thu ngân sách nhà nước', THU_NSNN)}
      <h3 class="sec">Thông tin khoản nộp</h3>${khoan(l, true)}${block(NHOM_THUE[l.kind].muc, X.noiDungThue(l.khoan))}
      <div class="box two gd-tt">${field(['Mã giao dịch', l.id])}<div class="field"><span>Trạng thái</span>${tag(l.tt)}</div>${field(['Người tạo lệnh', 'Maker_01'])}${field(['Thời gian tạo lệnh', l.luc])}</div>
      ${l.tt === 'tuchoi' && l.lydo ? block('Lý do từ chối', [['Nội dung', l.lydo]]) : ''}
      </div>${mo ? `<div class="bar hai-nut">${btn('pheduyet', 'cta main', 'Phê duyệt')}${btn('tuchoi', 'cta phu', 'Từ chối')}</div>` : ''}`; },

    'c-otp': () => `<div class="scroll xam">${top('Xác thực Smart OTP')}<p class="otp-d">Mã Smart OTP dùng để xác thực giao dịch.<br>Vui lòng chọn “Xác nhận” để tiếp tục giao dịch này.</p>
      <div class="otp" aria-label="Mã đã điền sẵn">${'999999'.split('').map(c => `<b>${c}</b>`).join('')}</div><p class="otp-h">Mã sẽ hết hiệu lực sau <b id="dem">01:46</b></p></div><div class="bar one plain">${btn('otp-ok', 'cta main', 'Xác nhận')}</div>`,

    'c-kq': () => { const l = lenh(); return `<div class="scroll ok"><img class="lg" src="assets/pvcombank.png" width="113" height="64" alt="PVcomBank">
      <div class="paper"><img class="ck" src="assets/check.png" width="58" height="58" alt=""><h2>Phê duyệt lệnh thanh toán thuế thành công</h2><strong>${money(tien(l))} <u>VND</u></strong><time>16:35 - 20/05/2026</time>
        <div class="two">${field(['Số tài khoản', TAI_KHOAN[l.acc].so])}${field(['Tên tài khoản', CONG_TY.ten])}<div class="field ca">${field(['Dịch vụ', NHOM_THUE[l.kind].dichVu])}</div>${field(['Mã giao dịch', l.id])}<div class="field"><span>Phí giao dịch (bao gồm VAT)</span><b class="mp">Miễn phí</b></div></div>
        <hr class="dut"><h3 class="sec">Thông tin khoản nộp</h3>${khoan(l)}${btn('xemthem-c', 'more', I.info + 'Xem thêm')}</div></div>
      <div class="bar one three">${btn('c-nav-home', 'sq x', I.home, 'aria-label="Về Trang chủ"')}${btn('c-nhatky', 'cta main', 'Nhật ký phê duyệt')}</div>`; },

    'c-tuchoi': () => `<div class="scroll">${head('Từ chối phê duyệt')}<p class="lead mo">Vui lòng nhập lý do từ chối để hệ thống gửi lại thông tin cho người khởi tạo.</p>
      <label class="ld" data-act="lydo"><span>Lý do từ chối</span><textarea id="lydo" rows="1" maxlength="200" placeholder="Nhập lý do từ chối" data-khoa readonly>${X.esc(X.S.lydo)}</textarea><small><b id="ld-n">${X.S.lydo.length}</b>/200</small></label></div>
      <div class="bar one plain">${btn('tc-ok', 'cta main', 'Xác nhận', X.S.lydo.trim() ? '' : 'disabled')}</div>${X.dan() ? `<div class="kb" aria-hidden="true">${X.phim('QWERTYUIOP')}${X.phim('ASDFGHJKL')}<div><i class="g">⇧</i>${[...'ZXCVBNM'].map(c => `<i>${c}</i>`).join('')}<i class="g">⌫</i></div><div><i class="w g">123</i><i class="sp">space</i><i class="w g">Go</i></div></div>` : ''}`
  });
  SHEETS['c-chitiet'] = () => { const l = lenh(); return ['tall flush', `${shHead('Chi tiết giao dịch')}<div class="sh-scroll">${block('Thông tin thanh toán thuế', X.nguoiNop(l.acc))}${block(NHOM_THUE[l.kind].muc, [['Tổng tiền', money(tien(l)) + ' VND'], ...X.noiDungThue(l.khoan)])}${block('Thông tin tài khoản thu ngân sách nhà nước', THU_NSNN)}</div>`]; };
  MODALS.faceid = () => ({ tho: `<div class="shade on"></div><div class="fid" role="status"><svg class="fmat" width="80" height="80" viewBox="0 0 80 80" aria-hidden="true"><g class="goc"><path d="M11.700 27v-7.800a8.400 8.400 0 0 1 8.400-8.400h7.800M11.700 52.100v7.800a8.400 8.400 0 0 0 8.400 8.400h7.800M68.300 27v-7.800a8.400 8.400 0 0 0-8.400-8.400h-7.800M68.300 52.100v7.800a8.400 8.400 0 0 1-8.400 8.400h-7.800"/></g><g class="mat"><path d="M50.300 51.200a22 22 0 0 1-18.900 0M41.300 30.600v9.600a3.800 3.800 0 0 1-2.900 3.700l-.7.200M28.800 30.600V36M53 30.600V36"/></g><circle class="vong1" cx="40" cy="39.500" r="29"/><circle class="vong2" cx="40" cy="39.500" r="29"/><path class="dau" pathLength="1" d="m27 40.500 9 9 17.500-19"/></svg><b>Face ID</b></div>` });

  window.nhapLyDo = v => { X.S.lydo = v; const t = document.querySelector('#lydo'); if (!t) return; if (t.value !== v) t.value = v; t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; document.querySelector('#ld-n').textContent = v.length; document.querySelector('[data-act="tc-ok"]').disabled = !v.trim(); };
  const loi = t => { toast(t); document.querySelector('#toast').className = 'on ok loi'; document.querySelector('#toast').insertAdjacentHTML('afterbegin', '<i>×</i>'); };
  const dem = n => { const e = document.querySelector('#dem'); if (!e || n < 0) return; e.textContent = `0${n / 60 | 0}:${String(n % 60).padStart(2, '0')}`; after(1000, () => dem(n - 1)); };
  const quet = xong => { X.busy = true; X.S.modal = 'faceid'; drawModal(); after(900, () => document.querySelector('.fid')?.classList.add('quay')); after(1750, () => document.querySelector('.fid')?.classList.add('xong')); after(2450, () => { X.busy = false; X.S.modal = null; drawModal(); xong(); }); };
  DUNG_CHUNG.quet = quet;

  THEM.push((a, el, k, v) => {
    const S = X.S;
    if (k === 'cx') { S.lenh = v; const l = lenh(); if (l.tt === 'cho') X.kho.xet = v; return go('c-ct') ?? true; }
    switch (a) {
      case 'c-nav-home': S.lenh = null; go('c-home', S.screen === 'c-ql' ? 'fade' : 'back', true); X.hist = []; return true;
      case 'c-nav-pd': if (S.screen !== 'c-ql') go('c-ql', 'fade'); return true;
      case 'c-xemtat': return go('c-ql', 'fade') ?? true;
      case 'ql-0': S.q = ''; return go('c-ds') ?? true;
      case 'c-nhatky': S.q = ''; S.lenh = null; go('c-nk', 'fwd', true); X.hist = ['c-home', 'c-ql']; return true;
      case 'pheduyet': quet(() => { go('c-otp'); dem(105); advance(); }); return false;
      case 'otp-ok': X.busy = true; el.classList.add('load'); el.innerHTML = '<i class="spin"></i>Đang phê duyệt';
        after(1200, () => { X.busy = false; lenh().tt = 'duyet'; go('c-kq', 'fwd', true); X.hist = ['c-home', 'c-ql']; advance(); }); return false;
      case 'xemthem-c': return sheet('c-chitiet') ?? true;
      case 'tuchoi': S.lydo = ''; go('c-tuchoi'); return true;
      case 'lydo': if (!X.dan() && S.lydo) { const t = document.querySelector('#lydo'); t.readOnly = false; t.focus(); return true; }
        { X.busy = true; let n = 0; const go1 = () => { n += 2; window.nhapLyDo(LY_DO.slice(0, n)); n < LY_DO.length ? after(45, go1) : (X.busy = false, advance()); }; go1(); } return false;
      case 'tc-ok': { X.busy = true; el.classList.add('load'); el.innerHTML = '<i class="spin"></i>Đang gửi';
        const hong = X.flowId === 'tuchoi-loi';
        after(900, () => { X.busy = false; const l = lenh(); if (!hong) { l.tt = 'tuchoi'; l.lydo = S.lydo; }
          go(hong ? 'c-ds' : 'c-nk', 'fwd', true); X.hist = ['c-home', 'c-ql']; hong ? loi('Từ chối yêu cầu không thành công') : toast('Từ chối yêu cầu thành công', true); advance(); }); return false; }
    }
  });
});

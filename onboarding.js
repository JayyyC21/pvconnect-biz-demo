/* Mở tài khoản doanh nghiệp trực tuyến. Một người làm từ đầu tới cuối: nộp hồ sơ, định danh và ký số. Người này là người đại diện pháp luật, vừa nhập vừa duyệt lệnh.
   Màn theo Figma "Prototype", trang Onboarding. Tên người, số giấy tờ, email, điện thoại đều là minh hoạ. */

/* Trạng thái hồ sơ: d là các ô đã điền, hs là các khối đã có tệp, dang là khối đang chọn tệp */
const O_DAU = () => ({ tep: 0, d: [], doc: 0, tick: 0, mh: '', hs: [], anh: 0, dang: '', cach: 'cc', ks: 0 });
const O_ND = VAI.motk.nguoi, O_KT = 'Trần Văn B', O_TEP = 'Sample-File-1.pdf', O_CCCD = '001090000000', O_DC = CONG_TY.diaChi;
/* nhom: chạm một ô trống thì demo điền hộ cả nhóm */
const O_O = {
  sdt: ['Số điện thoại người kê khai', '0910000456', 'Nhập số điện thoại', 'dk'], email: ['Email người kê khai', 'nguyenvana@example.com', 'Nhập email', 'dk'],
  gthieu: ['Mã nhân viên giới thiệu (nếu có)', 'NV000123', 'Nhập mã nhân viên', 'gt'],
  htpl: ['Hình thức pháp lý', 'Công ty TNHH', 'Chọn hình thức pháp lý', 'tt1'], lvkd: ['Lĩnh vực kinh doanh', 'Bán lẻ hàng tiêu dùng', 'Chọn lĩnh vực', 'tt1'],
  sndd: ['Số người đại diện pháp luật của Tổ chức', '1', '0', 'tt2'], suq: ['Số người uỷ quyền của người đại diện pháp luật', '1', '0', 'tt2'], cn: ['Chi nhánh mở', 'CHI NHANH HA NOI', 'Chọn chi nhánh mở', 'tt2'],
  dthu: ['Doanh thu năm gần nhất', 'Dưới 10 tỷ', 'Chọn khoảng doanh thu', 'tc'], emtc: ['Email tổ chức', 'congty@example.com', 'Nhập email', 'tc'], sdtc: ['Số điện thoại tổ chức', '0240000000', 'Nhập số điện thoại', 'tc'],
  ddkd: ['Địa điểm kinh doanh', O_DC, 'Nhập địa chỉ', 'tc'], cvu: ['Chức vụ', 'Tổng Giám đốc', 'Chọn chức vụ', 'tc'],
  hhan: ['Ngày hết hạn', '01/01/2033', 'dd/mm/yyyy', 'cc'], cvu2: ['Chức vụ', 'Tổng Giám đốc', 'Chọn chức vụ', 'cc'], dcll: ['Địa chỉ liên lạc', O_DC, 'Nhập địa chỉ liên lạc', 'cc'], ttct: ['Tình trạng cư trú', 'Người cư trú', 'Chọn tình trạng cư trú', 'cc'],
  em2: ['Email', 'nguyenvana@example.com', 'Nhập email', 'cc'], sdt2: ['Số điện thoại', '0910000456', 'Nhập số điện thoại', 'cc'],
  dkkd: ['Đăng ký doanh nghiệp/Quyết định thành lập doanh nghiệp', CONG_TY.mst, 'Nhập số ĐKKD hoặc QĐTL', 'kk'], sdnd: ['Số điện thoại', '0910000456', 'Nhập SĐT Người Đại diện Pháp luật', 'sd']
};
const oNhom = n => Object.keys(O_O).filter(k => O_O[k][3] === n);
const O_HS = [
  ['ndd', 'CCCD/Căn cước của Người đại diện theo pháp luật', 'Chọn tối đa 01 tệp định dạng .pdf hoặc chụp ảnh CCCD', 'anh'],
  ['gd', 'Quyết định bổ nhiệm hoặc hợp đồng thuê Giám đốc/Tổng Giám đốc.', ''],
  ['uq', 'Giấy uỷ quyền hoặc văn bản uỷ quyền của Người đại diện theo pháp luật', ''],
  ['cuq', 'CCCD/Căn cước của Người được người đại diện theo pháp luật uỷ quyền', 'Chọn tối đa 01 tệp định dạng .pdf hoặc chụp ảnh CCCD mỗi người', 'anh', 'CCCD/Căn cước của Người được uỷ quyền 1'],
  ['kt', 'Quyết định bổ nhiệm hoặc hợp đồng thuê Kế toán trưởng/Người phụ trách kế toán.', ''],
  ['ckt', 'CCCD/Căn cước của Kế toán trưởng/Người phụ trách kế toán.', 'Chọn tối đa 01 tệp định dạng .pdf hoặc chụp ảnh CCCD', 'anh'],
  ['csh', 'Phiếu khai báo Chủ sở hữu hưởng lợi', '', 'mau'], ['ntl', 'Phiếu khai báo Người thành lập tổ chức', '', 'mau'],
  ['md', 'Mẫu dấu', '', 'info'], ['ck', 'Chữ ký', '', 'info']
];
const O_HET = O_HS.map(h => h[0]);
const O_GIAY = ['Giấy chứng nhận đăng ký doanh nghiệp', 'CCCD của Người đại diện theo pháp luật', 'CCCD của Kế toán trưởng/Phụ trách kế toán', 'Quyết định bổ nhiệm Kế toán trưởng/Phụ trách kế toán/Hợp đồng thuê kế toán', 'Mẫu dấu và chữ ký', 'Phiếu khai báo Chủ sở hữu hưởng lợi', 'Phiếu khai báo Người thành lập tổ chức'];

/* Đang tự bấm thì suy ra luồng con từ màn đang xem */
VAI.motk.luong = S => {
  const m = S.screen;
  if (m === 'o-login') return null;
  if (/^o-(ks|store|misa|ht)/.test(m) || (m === 'o-otp' && S.otp === 'ks') || (m === 'o-tep' && S.tuMan === 'o-ks3')) return 'mtk-ky-so';
  return /^o-(dkkd|sdt|ktra|ly|qr|nfc|video|quay|c06)/.test(m) || (m === 'o-otp' && S.otp === 'dd') ? 'mtk-dinh-danh' : 'mtk-ho-so';
};

/* ---------- Luồng ---------- */
const O_1 = { ...O_DAU(), tep: 1 }, O_2 = { ...O_1, d: oNhom('dk') }, O_3 = { ...O_2, doc: 1, tick: 1 }, O_4 = { ...O_3, d: [...O_2.d, ...oNhom('tt1')] },
  O_5 = { ...O_4, mh: 'mot', d: [...O_4.d, ...oNhom('tt2')] }, O_6 = { ...O_5, d: [...O_5.d, ...oNhom('tc')] }, O_7 = { ...O_6, anh: 1, d: [...O_6.d, ...oNhom('cc')], hs: ['ndd'] }, O_8 = { ...O_7, hs: O_HET };
FLOWS['mtk-ho-so'] = {
  title: 'Đăng ký và nộp hồ sơ', vai: 'motk', vao: 1, ketTieuDe: 'Đã nộp hồ sơ', ket: 'Bước tiếp theo là định danh trực tuyến.',
  groups: [['Bắt đầu đăng ký', 0, 2], ['Đăng ký doanh nghiệp', 3, 6], ['Thông tin tài khoản và tổ chức', 7, 10], ['Hồ sơ và phân vai trò', 11, 16]],
  steps: danhSo('MH', [
    { t: 'Trước đăng nhập', d: 'Khách chưa có tài khoản đăng ký ngay từ màn đầu tiên.', h: ['Bấm Đăng ký ngay'], a: ['o-dangky'], st: { screen: 'o-login' } },
    { t: 'Giới thiệu', d: 'Khách biết trước quyền lợi và hồ sơ cần chuẩn bị.', h: ['Bấm Mở tài khoản'], a: ['o-mo'], cham: 1600, st: { screen: 'o-intro' } },
    { t: 'Chọn loại khách hàng', d: 'Hộ kinh doanh và tổ chức có hồ sơ khác nhau.', h: ['Bấm Tài khoản Tổ chức'], a: ['o-tochuc'], st: { sheet: 'o-loai' } },
    { t: 'Đăng ký mở tài khoản', d: 'Chỉ cần tải một tệp, hệ thống tự đọc thông tin doanh nghiệp.', h: ['Bấm Tải lên'], a: ['ot-dkdn'], st: { sheet: null, screen: 'o-dk' } },
    { t: 'Chọn tệp', d: 'Đây là màn chọn tệp có sẵn của điện thoại.', h: ['Chọn tệp ' + O_TEP], a: ['o-tep-ok'], st: { screen: 'o-tep', tuMan: 'o-dk', o: { ...O_DAU(), dang: 'dkdn' } } },
    { t: 'Kiểm tra và bổ sung', d: 'Thông tin đọc từ tệp đã điền sẵn, chỉ còn phần liên hệ.', h: ['Bấm ô số điện thoại, demo điền hộ', 'Bấm Tiếp tục'], a: ['od-sdt', 'o-dk-ok'], st: { screen: 'o-dk', o: O_1 } },
    { t: 'Xác thực OTP', d: 'Mã gợi ý ngay trên bàn phím.', h: ['Bấm mã gợi ý'], a: ['o-ma'], st: { screen: 'o-otp', otp: 'dk', o: O_2 } },
    { t: 'Lưu ý khi mở tài khoản', d: 'Phải xem hết nội dung thì mới đồng ý được.', h: ['Bấm để cuộn nhanh', 'Tick cam kết', 'Bấm Đồng ý'], a: ['o-cuon', 'o-tick', 'o-dongy'], st: { screen: 'o-fatca', otp: null } },
    { t: 'Thông tin mở tài khoản', d: 'Thanh tiến độ cho biết đang ở phần 1 trên 5.', h: ['Bấm ô đầu tiên, demo điền hộ', 'Bấm Mô hình quản lý tài khoản'], a: ['od-htpl', 'o-mh'], st: { screen: 'o-tt', o: O_3 } },
    { t: 'Chọn mô hình quản lý', d: 'Một vai trò nghĩa là một người vừa tạo lệnh vừa duyệt lệnh.', h: ['Chọn Một vai trò', 'Bấm ô tiếp theo, demo điền hộ', 'Bấm Tiếp tục'], a: ['o-mh-mot', 'od-sndd', 'o-tt-ok'], st: { sheet: 'o-mohinh', o: O_4 } },
    { t: 'Thông tin Tổ chức', d: 'Phần lớn đã có từ tệp đăng ký, chỉ bổ sung ô còn trống.', h: ['Bấm ô Doanh thu, demo điền hộ', 'Bấm Tiếp tục'], a: ['od-dthu', 'o-tc-ok'], st: { sheet: null, screen: 'o-tc', o: O_5 } },
    { t: 'Cung cấp hồ sơ', d: 'Giấy tờ cá nhân chụp trực tiếp được, không cần scan.', h: ['Bấm Chụp ảnh'], a: ['oc-ndd'], st: { screen: 'o-hs', o: O_6 } },
    { t: 'Kiểm tra thông tin trên thẻ', d: 'Chụp đủ hai mặt thì thông tin tự điền, chỉ bổ sung ô còn trống.', h: ['Bấm ô Chức vụ, demo điền hộ', 'Bấm Xác nhận'], a: ['od-cvu2', 'o-cc-ok'], st: { sheet: 'o-cccd', o: { ...O_6, anh: 1 } } },
    { t: 'Các tệp còn lại', d: 'Mỗi loại giấy tờ một khối, thiếu khối nào thấy ngay.', h: ['Bấm Chọn tệp'], a: ['ot-gd'], st: { sheet: null, o: O_7 } },
    { t: 'Chọn tệp', d: 'Chọn một tệp, demo điền sẵn các tệp còn lại.', h: ['Chọn tệp ' + O_TEP, 'Bấm Tiếp tục'], a: ['o-tep-ok', 'o-hs-ok'], st: { screen: 'o-tep', tuMan: 'o-hs', o: { ...O_7, dang: 'gd' } } },
    { t: 'Phân vai trò', d: 'Một vai trò nên cùng một người vừa nhập vừa duyệt. Hệ thống tự phân, khách chỉ kiểm lại.', h: ['Bấm Tiếp tục'], a: ['o-vt-ok'], st: { screen: 'o-vt', o: O_8 } },
    { t: 'Chờ định danh', d: 'Người nộp hồ sơ chính là người đại diện nên định danh được ngay.', h: ['Bấm Định danh ngay'], a: ['o-ddngay'], st: { screen: 'o-cho', o: O_8 } }
  ])
};
const O_D = { ...O_DAU(), d: ['dkkd', 'sdnd'] };
FLOWS['mtk-dinh-danh'] = {
  title: 'Định danh trực tuyến', vai: 'motk', noi: 1, ketTieuDe: 'Đã định danh xong', ket: 'Bước tiếp theo là ký số hợp đồng.',
  groups: [['Tìm hồ sơ', 0, 3], ['Kiểm tra hồ sơ', 4, 6], ['Quét căn cước', 7, 9], ['Quay khuôn mặt', 10, 11]],
  steps: danhSo('DD', [
    { t: 'Trước đăng nhập', d: 'Quay lại sau vẫn định danh tiếp được ngay từ màn đăng nhập.', h: ['Bấm Định danh tài khoản'], a: ['o-ddtk'], st: { screen: 'o-login' } },
    { t: 'Thông tin đăng ký doanh nghiệp', d: 'Tìm lại hồ sơ bằng số đăng ký kinh doanh.', h: ['Bấm ô nhập, demo điền hộ', 'Bấm Tiếp tục'], a: ['od-dkkd', 'o-kk-ok'], st: { screen: 'o-dkkd' } },
    { t: 'Số điện thoại đăng ký hồ sơ', d: 'Phải đúng số của người đại diện đã khai trong hồ sơ.', h: ['Bấm ô nhập, demo điền hộ', 'Bấm Tiếp tục'], a: ['od-sdnd', 'o-sd-ok'], st: { screen: 'o-sdt', o: { ...O_DAU(), d: ['dkkd'] } } },
    { t: 'Xác thực OTP', d: 'Mã gửi về số của người đại diện.', h: ['Bấm mã gợi ý'], a: ['o-ma'], st: { screen: 'o-otp', otp: 'dd', o: O_D } },
    { t: 'Lưu ý khi mở tài khoản, thẻ', d: 'Nhắc điều kiện trước khi xem hồ sơ.', h: ['Bấm Tôi đã hiểu'], a: ['o-hieu'], st: { sheet: 'o-luuy' } },
    { t: 'Kiểm tra hồ sơ', d: 'Người đại diện xem lại từng giấy tờ trước khi đồng ý.', h: ['Bấm Đồng ý'], a: ['o-kt-ok'], st: { sheet: null, otp: null, screen: 'o-ktra' } },
    { t: 'Lưu ý khi định danh', d: 'Nêu rõ cần chuẩn bị gì để không phải làm lại.', h: ['Bấm Đồng ý'], a: ['o-ly-ok'], st: { screen: 'o-ly' } },
    { t: 'Chọn cách định danh', d: 'Dùng căn cước gắn chip hoặc ứng dụng VNeID.', h: ['Bấm Tiếp tục'], a: ['o-cach-ok'], st: { sheet: 'o-cach' } },
    { t: 'Quét chip căn cước: bước 1', d: 'Quét mã QR trên thẻ xong mới tới bước đọc chip.', h: ['Bấm Bắt đầu'], a: ['o-nfc1-ok'], st: { sheet: null, screen: 'o-nfc1' } },
    { t: 'Quét chip căn cước: bước 2', d: 'Giữ yên thẻ cho tới khi máy báo xong.', h: ['Bấm Bắt đầu'], a: ['o-nfc2-ok'], st: { screen: 'o-nfc2' } },
    { t: 'Quay video chân dung', d: 'Ba lưu ý bằng hình, đọc nhanh trước khi quay.', h: ['Bấm Bắt đầu quay video'], a: ['o-quay-ok'], st: { screen: 'o-video' } },
    { t: 'Kết quả xác thực', d: 'Thông tin đọc từ chip để người đại diện đối chiếu lần cuối.', h: ['Bấm Xác nhận'], a: ['o-c06-ok'], st: { screen: 'o-c06' } }
  ])
};
const O_K = { ...O_D, ks: 1 };
FLOWS['mtk-ky-so'] = {
  title: 'Ký số hợp đồng', vai: 'motk', vao: 1, ketTieuDe: 'Đã nộp đủ hồ sơ', ket: 'Ngân hàng phản hồi kết quả trong tối đa 02 giờ làm việc.',
  groups: [['Nhận hợp đồng', 0, 2], ['Cài app ký số', 3, 5], ['Ký trên app đối tác', 6, 8], ['Tải lên và hoàn tất', 9, 13]],
  steps: danhSo('KS', [
    { t: 'Xác thực OTP', d: 'Xác thực thêm một lần trước khi mở hợp đồng.', h: ['Bấm mã gợi ý'], a: ['o-ma'], st: { screen: 'o-otp', otp: 'ks', o: O_D } },
    { t: 'Bước 1: tải hợp đồng', d: 'Tải hợp đồng về máy để mang đi ký.', h: ['Bấm Tải xuống hợp đồng và tiếp tục'], a: ['o-ks1-ok'], st: { screen: 'o-ks1', otp: null } },
    { t: 'Bước 2: chọn cách ký', d: 'Chưa có chữ ký số thì mua mới ngay trên app đối tác.', h: ['Bấm Misa'], a: ['o-misa'], cham: 1400, st: { screen: 'o-ks2', o: O_K } },
    { t: 'App Store', d: 'Khách rời PVConnect BIZ, sang kho ứng dụng của điện thoại.', h: ['Bấm Nhận'], a: ['o-nhan'], cham: 900, st: { screen: 'o-store' } },
    { t: 'Cài xong', d: 'Nút Nhận đổi thành Mở.', h: ['Bấm Mở'], a: ['o-moapp'], st: { tai: 2 } },
    { t: 'Đăng nhập app đối tác', d: 'Tài khoản này của MISA, không phải của ngân hàng.', h: ['Bấm Đăng nhập'], a: ['o-dn'], st: { screen: 'o-misa', misa: 'dn' } },
    { t: 'Chọn tài liệu cần ký', d: 'Từ màn này là mô phỏng, chưa có hình thật của app MISA.', h: ['Bấm Ký số'], a: ['o-ky'], st: { misa: 'ds' } },
    { t: 'Xác nhận ký', d: 'Theo hướng dẫn của MISA, khách đồng ý trong 60 giây rồi xác thực khuôn mặt.', h: ['Bấm Đồng ý'], a: ['o-dy'], st: { misa: 'xn' } },
    { t: 'Ký xong, quay lại', d: 'Khách phải tự quay lại PVConnect BIZ.', h: ['Bấm Quay lại PVConnect BIZ'], a: ['o-vebiz'], st: { misa: 'xong' } },
    { t: 'Xác nhận đã ký', d: 'Ứng dụng giữ nguyên chỗ khách vừa rời đi.', h: ['Bấm Xác nhận đã ký số'], a: ['o-ks2-ok'], st: { screen: 'o-ks2' } },
    { t: 'Bước 3: tải lên hợp đồng', d: 'Khách chọn lại tệp đã ký trên điện thoại.', h: ['Bấm Tải lên'], a: ['ot-hdks'], st: { screen: 'o-ks3' } },
    { t: 'Chọn tệp đã ký', d: 'Đây là màn chọn tệp có sẵn của điện thoại.', h: ['Chọn tệp ' + O_TEP], a: ['o-tep-ok'], st: { screen: 'o-tep', tuMan: 'o-ks3', o: { ...O_K, dang: 'hdks' } } },
    { t: 'Kiểm tra và gửi', d: 'Cam kết nằm ngay trên nút Tiếp tục.', h: ['Bấm Tiếp tục'], a: ['o-ks3-ok'], st: { screen: 'o-ks3', o: { ...O_K, ks: 2 } } },
    { t: 'Hoàn tất', d: 'Khách biết khi nào có kết quả và nhận qua kênh nào.', h: ['Bấm Về trang chủ để kết thúc'], a: ['o-ve'], st: { screen: 'o-ht' } }
  ])
};

/* ---------- Màn hình ---------- */
MO_RONG.push(X => {
  const { $, I, btn, pic, shHead, esc, SCREENS, SHEETS, THEM, go, sheet, after, advance, toast, drawSheet } = X;
  const ico = (n, w = 24, d = 'svg') => `<img src="assets/${n}.${d}" width="${w}" height="${w}" alt="">`;
  const top = (t, r = '', b = true) => `<div class="topbar">${b ? btn('back', 'ic', I.back, 'aria-label="Quay lại"') : ''}<b>${t}</b>${r}</div>`;
  const huy = btn('o-huy', 'link', 'Huỷ');
  const tien = n => `<div class="topbar tien">${btn('back', 'ic', I.back, 'aria-label="Quay lại"')}<span role="img" aria-label="Phần ${n} trên 5">${[1, 2, 3, 4, 5].map(i => `<i${i <= n ? ' class="on"' : ''}></i>`).join('')}</span>${huy}</div>`;
  const co = k => X.S.o.d.includes(k), du = n => oNhom(n).every(k => co(k) || (k === 'hhan' && X.S.o.vth));
  const san = (l, v, den) => `<div class="field ob${den ? ' den' : ''}"><span>${l}</span><b>${esc(v)}</b></div>`;
  const o = k => { const [l, v, g] = O_O[k]; return btn('od-' + k, 'field ob' + (co(k) ? '' : ' trong'), `<span>${l}</span><b${k === vua ? ' class="vua"' : ''}>${esc(co(k) ? v : g)}</b>`, co(k) ? 'disabled' : ''); };
  let vua = ''; // ô hoặc tệp vừa điền, chỉ ô đó có chuyển động
  const doi = (a, b) => `<div class="doi">${a}${b}</div>`;
  const tep = (x, t = O_TEP) => `<div class="tepd${x && x === vua ? ' vua' : ''}"><div><i>${t.endsWith('jpg') ? 'JPG' : 'PDF'}</i>${t}</div>${x ? btn('ox-' + x, '', I.close, 'aria-label="Xoá tệp"') : ''}</div>`;
  const nut = (a, t, mo = true) => btn(a, 'cta main', t, mo ? '' : 'disabled');
  const cam = '<div class="mophong">Mô phỏng</div>';
  const the = sau => `<div class="cccd${sau ? ' sau-the' : ''}" aria-hidden="true">${sau ? '<i class="chip"></i><i class="van"></i><p>IDVNM0000000000&lt;&lt;0<br>0000000M0000000VNM&lt;&lt;<br>NGUYEN&lt;&lt;VAN&lt;A&lt;&lt;&lt;&lt;&lt;&lt;</p>' : `<b>CĂN CƯỚC CÔNG DÂN</b><i class="ng"></i><p>Thẻ minh hoạ<br>${O_ND}<br>${O_CCCD}</p><i class="qr"></i>`}</div>`;
  const qr = (() => { let x = 7, s = ''; const n = 25, f = (r, c) => { const g = (a, b) => r >= a && r < a + 7 && c >= b && c < b + 7 ? (r === a || r === a + 6 || c === b || c === b + 6 || (r > a + 1 && r < a + 5 && c > b + 1 && c < b + 5)) : null; return g(0, 0) ?? g(0, n - 7) ?? g(n - 7, 0); };
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) { x = (x * 73 + 41) % 1009; const v = f(r, c), vien = (r < 8 && (c < 8 || c > n - 9)) || (r > n - 9 && c < 8); if (v ?? (!vien && x % 2)) s += `M${c} ${r}h1v1h-1z`; }
    return `<svg class="f qrs" viewBox="0 0 ${n} ${n}" role="img" aria-label="Mã QR minh hoạ"><path fill="#0b0d0f" d="${s}"/></svg>`; })();
  const phimSo = `<div class="kbs"><p class="gyb">${btn('o-ma', 'gy', '124689', 'aria-label="Điền mã gợi ý 124689"')}</p><div aria-hidden="true">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '000', '0', ''].map(c => `<i${c ? '' : ' class="x"'}>${c || ico('xoaso', 24)}</i>`).join('')}</div></div>`;
  const oMa = `<div class="otp" id="oma">${'<b></b>'.repeat(6)}</div>`;
  const longmisa = '<i class="misa-i" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M37 8C24 9 15 17 13 32l-3 8m3-8c8 1 16-3 18-10l-6 0 8-3c3-3 4-7 4-11M16 30c4-7 9-12 15-15"/><path d="M8 41c6-2 12 1 18-1"/></svg></i>';
  const veBiz = t => btn('o-vebiz', 've', '◂ ' + t);

  Object.assign(SCREENS, {
    'o-login': () => `<div class="scroll home o-login"><div class="hero"></div><div class="lg-top"><img src="assets/pvcombank.png" width="72" height="41" alt="PVcomBank">${btn('na', 'rd', pic('tainghe', 24), 'aria-label="Hỗ trợ"')}${btn('na', 'vn', ico('flag') + 'VN', 'aria-label="Ngôn ngữ: Tiếng Việt"')}</div>
      <div class="dots"><i></i><i></i><i></i><i></i></div>
      <div class="balance chao"><h2>Xin chào,</h2><p>Bạn chưa có tài khoản? ${btn('o-dangky', 'link', 'Đăng ký ngay')}</p>${btn('o-vao', 'cta main', 'Đăng nhập')}${btn('na', 'link gi', 'Quên mật khẩu?')}</div>
      <div class="tat3">${[['sotp', 'Lấy mã<br>Smart OTP'], ['dinhdanh', 'Định danh<br>tài khoản'], ['sinhtrac', 'Thu thập<br>sinh trắc học']].map(([i, t]) => btn(i === 'dinhdanh' ? 'o-ddtk' : 'na', '', `<i>${ico(i)}</i>${t}`)).join('')}</div>
      <div class="menu ic3">${[['hd1', 'Hướng dẫn sử dụng'], ['hd2', 'Đặt lịch hẹn giao dịch'], ['hd3', 'Tìm kiếm chi nhánh']].map(([i, t]) => btn('na', '', `${ico(i, 20)}<span>${t}</span>${I.right}`)).join('')}</div></div>`,

    'o-intro': () => `<div class="scroll gioi">${top('')}<img class="illo" src="assets/illo.png" width="223" height="156" alt=""><h1>Mở tài khoản online<br>cho Khách hàng tổ chức</h1><p class="phu1">Quản lý tài khoản Tổ chức hiệu quả,<br>đơn giản và an toàn.</p>
      <h2>Ưu điểm nổi bật</h2><ul class="uu">${[['u1', 'Mở tài khoản hoàn toàn online', 'Tối ưu thủ tục, online 100%'], ['u2', 'Nhận kết quả nhanh chóng', 'Nhận kết quả ngay sau khi hoàn tất hồ sơ'], ['u3', 'Định danh ngay trên ứng dụng', 'Chủ động và linh hoạt khi giao dịch'], ['u4', 'Quản lý tài khoản hiệu quả', 'Chủ động theo dõi giao dịch, dòng tiền và vận hành tài chính dễ dàng'], ['u5', 'An toàn &amp; bảo mật cao', 'Đảm bảo bảo mật và an toàn tuyệt đối']].map(([i, t, d]) => `<li><i>${ico(i, 20)}</i><span><b>${t}</b>${d}</span></li>`).join('')}</ul>
      <h2>Hồ sơ cần chuẩn bị</h2><div class="seg">${btn('na', '', 'Hộ kinh doanh')}${btn('o-tab', 'on', 'Tổ chức')}</div>
      <ul class="cham">${['Đăng ký doanh nghiệp/ Quyết định thành lập Tổ chức (có ký số của Doanh nghiệp/Tổ chức).', 'Tệp scan CCCD/Căn cước còn hiệu lực của Người đại diện theo pháp luật (có ký số của Tổ chức).', 'Tệp scan quyết định bổ nhiệm hoặc hợp đồng thuê Giám đốc/Tổng Giám đốc (có ký số của Tổ chức).', 'Tệp scan điều lệ Doanh nghiệp/Tổ chức nếu có từ 2 người đại diện trở lên (có ký số của Tổ chức).', 'Tệp scan giấy uỷ quyền hoặc văn bản uỷ quyền (nếu có) của Người đại diện theo pháp luật (có ký số của Tổ chức).', 'Tệp scan CCCD/Căn cước của Người được uỷ quyền (nếu có) của Người đại diện theo pháp luật (có ký số của Tổ chức).', 'Tệp scan quyết định bổ nhiệm hoặc hợp đồng thuê Kế toán trưởng/Người phụ trách kế toán (có ký số của Tổ chức).', 'Tệp scan CCCD/Căn cước của Kế toán trưởng/Người phụ trách kế toán (có ký số của Tổ chức).'].map(t => `<li>${t}</li>`).join('')}</ul>
      <h2>Hỗ trợ</h2><div class="ho">${ico('phone')}<span>Hotline<b>1900555592</b></span></div><div class="ho">${ico('note')}<span>Hướng dẫn sử dụng<b class="gc">Tài liệu hướng dẫn sử dụng</b></span></div></div><div class="bar one">${nut('o-mo', 'Mở tài khoản')}</div>`,

    'o-dk': () => { const S = X.S, t = S.o.tep; return `<div class="scroll cf">${top('Đăng ký mở tài khoản')}<div class="box kh"><b>Tải lên Đăng ký doanh nghiệp/ Quyết định thành lập Tổ chức</b><small>Định dạng: pdf. Tải lên tối đa: 1 tệp</small>${t ? tep('dkdn') : btn('ot-dkdn', 'link', ico('tailen', 20) + 'Tải lên')}</div>
      ${t ? `<div class="box form">${san('Loại giấy tờ pháp lý', 'Đăng ký doanh nghiệp')}${san('Số giấy tờ pháp lý', CONG_TY.mst)}${san('Mã số thuế', CONG_TY.mst)}${o('sdt')}${o('email')}${o('gthieu')}</div>` : ''}</div><div class="bar one">${nut('o-dk-ok', 'Tiếp tục', t && du('dk'))}</div>`; },

    'o-tep': () => `<div class="sau" inert aria-hidden="true">${SCREENS[X.S.tuMan]()}</div><div class="ios" role="dialog" aria-modal="true" aria-label="Chọn tệp"><div class="ios-top">${btn('back', '', I.back + 'iCloud Drive')}<b>Tải về</b>${btn('back', '', 'Huỷ')}</div><div class="ios-s">${I.search}Tìm kiếm</div>
      <div class="ios-g teps">${btn('o-tep-ok', '', `<i class="pdf">pdf</i>${O_TEP}<small>20/05/26 · 811 KB</small>`)}${['Hợp đồng', 'Hoá đơn', 'Sao kê', 'Báo cáo thuế', 'Chứng từ 2025'].map(t => `<div><i></i>${t}</div>`).join('')}</div></div>`,

    'o-otp': () => X.S.otp === 'dd' ? `<div class="scroll">${top('Xác thực OTP')}<p class="otp-d nhat">Mã OTP đã được gửi tới số điện thoại 091****456. Quý khách vui lòng nhập mã OTP để tiếp tục.</p>${oMa}<p class="gui tat">Gửi lại mã (25s)</p></div>${phimSo}`
      : `<div class="scroll">${top('', huy)}<h1 class="giua">Xác thực OTP</h1><p class="otp-d nhat">Mã OTP đã được gửi tới số điện thoại 091****456. Vui lòng nhập mã OTP để tiếp tục.</p>${oMa}<p class="gui">${btn('na', 'link', ico('guilai', 20) + 'Gửi lại mã')}</p></div>${phimSo}`,

    'o-fatca': () => { const s = X.S.o; return `<div class="scroll cf fatca">${top('Lưu ý khi mở tài khoản')}<div class="anh">${ico('docup', 120, 'png')}</div><ol><li><b>PVcomBank chưa hỗ trợ các doanh nghiệp trong nhóm FATCA đăng ký và mở tài khoản thanh toán trên kênh online.</b></li></ol>
      <h4>FATCA là gì?</h4><p>- “Đạo luật tuân thủ thuế đối với các tài khoản nước ngoài” (gọi tắt là FATCA) được Sở Thuế vụ Hoa Kỳ (IRS) ban hành ngày 18/03/2010 nhằm mục đích kiểm soát tuân thủ quy định nộp thuế của Hoa Kỳ, có hiệu lực ngày 01/07/2014.</p><p>- FATCA yêu cầu các Tổ chức/ Cá nhân Hoa Kỳ báo cáo về các tài khoản của mình được mở bên ngoài lãnh thổ Hoa Kỳ và các Tổ chức Tài chính ngoài Hoa Kỳ (các Tổ chức tín dụng, Chi nhánh ngân hàng nước ngoài tại các nước, gọi chung là TCTD) phải báo cáo thông tin định kỳ về các tài khoản được trực tiếp hoặc gián tiếp nắm giữ bởi Tổ chức/ Cá nhân Hoa Kỳ tại các TCTD cho IRS hoặc Cơ quan Thuế địa phương.</p>
      <h4>Đối tượng liên quan đến đạo luật FATCA?</h4><p>- Tổ chức được thành lập tại Mỹ hoặc chi nhánh Mỹ của một tổ chức thành lập ngoài Mỹ.<br>- Tổ chức tài chính thành lập ngoài Mỹ.<br>- Tổ chức phi tài chính thành lập ngoài Mỹ có chủ sở hữu nắm giữ trên 10% vốn là: Cá nhân có quốc tịch Mỹ/Cá nhân có thẻ xanh Mỹ/Cá nhân có thời gian lưu trú tại Mỹ ít nhất 31 ngày trong năm nay hiện tại và 183 ngày trong giai đoạn 3 năm, bao gồm năm hiện tại và 2 năm liền kề trước đó hoặc Tổ chức được thành lập tại Mỹ.</p>
      <ol start="2"><li><b>Lưu ý khác</b></li></ol><p>- Không sử dụng Hồ sơ, Giấy tờ giả. Khách hàng chịu hoàn toàn trách nhiệm trước pháp luật về thông tin đã cung cấp trong quá trình mở và sử dụng TKTT.<br>- Không được cho thuê, cho mượn tài khoản hoặc sử dụng tài khoản để thực hiện các giao dịch bất hợp pháp.<br>- Giữ bí mật thông tin, không cung cấp tên truy cập, mật khẩu, OTP, chữ ký điện tử, thông tin số thẻ cho bên thứ ba để truy cập/xác thực giao dịch liên quan tới Tài khoản (không cung cấp cho nhân viên Ngân hàng). Tuân thủ các quy định tại Bản điều khoản điều kiện về mở và sử dụng dịch vụ tài khoản thanh toán dành cho Khách hàng tổ chức tại PVcomBank</p>
      ${btn('o-tick', 'tick', '<i></i><span>Bằng việc nhấn vào nút “Đồng ý”, Quý khách xác nhận đã đọc, hiểu rõ và đồng ý các thông tin từ PVcomBank và xác nhận rằng Quý khách không thuộc nhóm đối tượng FATCA nêu trên</span>', `role="checkbox" aria-checked="${!!s.tick}"`)}</div>
      <div class="bar one">${s.doc ? '' : btn('o-cuon', 'cuon', I.down + 'Bấm để cuộn nhanh')}${nut('o-dongy', 'Đồng ý', s.doc && s.tick)}</div>`; },

    'o-tt': () => { const m = X.S.o.mh; return `<div class="scroll cf">${tien(1)}<h1>Thông tin mở tài khoản</h1><div class="box form">${o('htpl')}${o('lvkd')}${btn('o-mh', 'field ob' + (m ? '' : ' trong'), `<span>Mô hình quản lý tài khoản</span><b${vua === 'mh' ? ' class="vua"' : ''}>${m ? (m === 'hai' ? 'Hai vai trò' : 'Một vai trò') : 'Chọn mô hình quản lý'}</b>`)}${o('sndd')}${o('suq')}${o('cn')}</div></div><div class="bar one">${nut('o-tt-ok', 'Tiếp tục', m && du('tt1') && du('tt2'))}</div>`; },

    'o-tc': () => `<div class="scroll cf">${tien(2)}<h1>Thông tin Tổ chức</h1><h3 class="dam">Đăng ký doanh nghiệp/ Quyết định thành lập Tổ chức</h3>${tep()}<h3 class="dam">Thông tin doanh nghiệp</h3><div class="form">${san('Loại giấy tờ pháp lý', 'Đăng ký doanh nghiệp', 1)}${doi(san('Số giấy tờ pháp lý', CONG_TY.mst, 1), san('Ngày cấp', '01/01/2024'))}${san('Nơi cấp', 'Sở KH&ĐT TP. Hà Nội')}${san('Tên tổ chức bằng tiếng Việt', CONG_TY.ten)}${san('Tên tổ chức bằng tiếng nước ngoài (nếu có)', 'ABC COMPANY')}${san('Tên viết tắt (nếu có)', 'ABC')}${doi(san('Mã số thuế', CONG_TY.mst, 1), san('Ngày thành lập', '01/01/2024'))}${doi(san('Vốn điều lệ', '1,000,000,000'), san('Loại tiền tệ', 'VND'))}${o('dthu')}${o('emtc')}${o('sdtc')}${san('Địa chỉ trụ sở chính (theo Giấy ĐKDN/QĐTLDN)', O_DC)}${san('Địa chỉ trụ sở chính sau sáp nhập', O_DC)}${o('ddkd')}</div><hr class="cach">
      <h3 class="dam">Thông tin người đại diện pháp luật</h3><div class="form">${san('Họ và tên', O_ND)}${doi(o('cvu'), san('Ngày sinh', '01/01/1990'))}${doi(san('Số CCCD/Căn cước', O_CCCD), san('Ngày cấp', '01/01/2023'))}${san('Nơi cấp', 'Bộ Công an')}</div></div><div class="bar one">${nut('o-tc-ok', 'Tiếp tục', du('tc'))}</div>`,

    'o-hs': () => { const h = X.S.o.hs; return `<div class="scroll cf hoso">${tien(3)}<h1>Cung cấp hồ sơ</h1>${O_HS.map(([id, t, d, x, con]) => `<div class="box kh"><b>${t}${x === 'info' ? btn('na', 'inf', I.info, 'aria-label="Xem mẫu"') : ''}</b><small>${d || 'Chọn tối đa 01 tệp định dạng .pdf'}</small>${con ? `<p class="con">${con}</p>` : ''}
      ${h.includes(id) ? tep(id, id === 'ndd' && X.S.o.anh ? 'CCCD-hai-mat.jpg' : O_TEP) : `<div class="chon2">${btn('ot-' + id, 'link', ico('tailen', 20) + 'Chọn tệp')}${x === 'anh' ? btn('oc-' + id, 'link', ico('camera', 20) + 'Chụp ảnh') : x === 'mau' ? btn('na', 'link', I.down + 'Tải xuống mẫu') : ''}</div>`}</div>`).join('')}</div><div class="bar one">${nut('o-hs-ok', 'Tiếp tục', O_HET.every(i => h.includes(i)))}</div>`; },

    'o-cam': () => { const s = X.S.cam === 'sau'; return `<div class="mayanh"><div class="bc"><p class="nhac">${s ? 'Lật thẻ và chụp mặt sau (mặt có mã QR và dãy ký tự MRZ)' : 'Ảnh bị mờ, hãy giữ chắc thiết bị'}</p><div class="khung">${the(s)}</div></div><h2>Chụp mặt ${s ? 'sau' : 'trước'} CCCD</h2><p>Đảm bảo hình ảnh rõ ràng, không bị<br>mất góc hoặc mờ nhòe</p><div class="nutcam" aria-hidden="true"><i><svg class="f" viewBox="0 0 24 24"><path fill="#fff" d="M13.500 2 5 13.500h5.500L9.500 22 19 9.500h-6z"/></svg></i><i><svg viewBox="0 0 24 24"><path d="M19 12a7 7 0 1 1-3-5.700M16 2.500v4.200h-4.200"/></svg></i><i><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.500"/><path d="M12 11v5M12 8v.1"/></svg></i></div></div>`; },

    'o-vt': () => { const ct = (cv, sd, em) => `<dl>${[['Chức vụ', cv], ['Số điện thoại', sd], ['Email', em], ['Số CCCD', O_CCCD]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
      const nd = ct('Đại diện pháp luật', '0910 000 456', 'nguyenvana@example.com'), kt = ct('Kế toán trưởng', '0910 000 123', 'nguoinhap@example.com'), mot = X.S.o.mh !== 'hai'; // một vai trò: người nhập cũng là người duyệt
      return `<div class="scroll cf">${tien(4)}<h1>Phân vai trò sử dụng dịch vụ ngân hàng điện tử</h1><p class="lead">Dịch vụ ngân hàng điện tử sẽ được tự động phân quyền theo thông tin Quý khách đã khai báo ở bước trước. Quý khách có thể thay đổi tại quầy giao dịch.</p>
      <div class="vtr"><h3>Người quản trị</h3><details><summary>${O_ND}${I.right}</summary>${nd}</details></div>
      <div class="vtr"><h3>Người duyệt</h3><p>Chọn ít nhất một người giữ vai trò Người duyệt</p><details class="vt-d"><summary>${O_ND}${I.right}</summary>${nd}</details></div>
      <div class="vtr"><h3>Người nhập</h3><details><summary>${mot ? O_ND : O_KT}${I.right}</summary>${mot ? nd : kt}</details></div></div><div class="bar one">${nut('o-vt-ok', 'Tiếp tục')}</div>`; },

    'o-cho': () => `<div class="scroll ok"><img class="lg" src="assets/pvcombank.png" width="113" height="64" alt="PVcomBank"><div class="paper"><img class="ck" src="assets/check.png" width="58" height="58" alt=""><h2>Người đại diện cần định danh để hoàn tất hồ sơ</h2><time>16:20 - 20/05/2026</time>
      <div class="loi"><p>Hồ sơ đăng ký của Quý khách đang ở trạng thái chờ định danh. Người đại diện pháp luật cần định danh trước <b>16:20 ngày 23/05/2026</b> để tiếp hoàn tất hồ sơ.</p><p>Nếu bạn là Người đại diện theo pháp luật, hãy thực hiện định danh ngay. Nếu không, vui lòng chia sẻ mã QR tải ứng dụng bên dưới để Người đại diện theo pháp luật thực hiện định danh.</p></div>${qr}</div></div>
      <div class="bar one three">${btn('na', 'sq x', ico('chiase', 20), 'aria-label="Chia sẻ"')}${btn('na', 'sq x', I.down, 'aria-label="Tải xuống"')}${nut('o-ddngay', 'Định danh ngay')}</div>`,

    'o-dkkd': () => nhap1('Thông tin đăng ký doanh nghiệp', 'dkkd', 'o-kk-ok'),
    'o-sdt': () => nhap1('Số điện thoại đăng ký hồ sơ', 'sdnd', 'o-sd-ok'),
    'o-ktra': () => `<div class="scroll cf xam">${top('Kiểm tra hồ sơ đăng ký', huy, false)}<div class="giay">${O_GIAY.map(t => btn('na', '', `<span>${t}</span>${I.right}`)).join('')}</div></div><div class="bar one ky"><p>Bằng cách nhấn “<b>Đồng ý</b>”, Quý khách xác nhận nội dung của giấy đề nghị kiêm hợp đồng mở TKTT là chính xác và đã được ký số bởi người đại diện pháp luật.</p><div>${btn('na', 'cta nhe', 'Từ chối')}${nut('o-kt-ok', 'Đồng ý')}</div></div>`,
    'o-ly': () => `<div class="scroll cf xam">${top('Lưu ý khi định danh trực tuyến')}<div class="tin">${ico('infoxanh', 24)}<span>Vui lòng xem hết và đồng ý với điều khoản điều kiện để tiếp tục</span></div><ol class="ly">${['Chuẩn bị CCCD gắn chip hoặc ứng dụng VNeID đã được định danh cấp 2', 'Đảm bảo đường truyền internet ổn định', 'Vui lòng chọn môi trường yên tĩnh, ánh sáng tốt và ít bị gián đoạn để camera có thể nhận diện gương mặt và giấy tờ của Quý Khách một cách chính xác', 'Tuân thủ theo hướng dẫn của Ngân hàng PVcomBank', 'Trước khi hoàn tất định danh, Quý Khách vui lòng kiểm tra lại các thông tin đã kê khai để đảm bảo không có sai sót', 'Sau khi hoàn thành định danh, Quý Khách vui lòng theo dõi các thông báo từ ngân hàng để biết kết quả hoặc các bước tiếp theo cần thực hiện', `Bằng việc bấm vào nút <b>“Đồng ý”</b>, Quý Khách xác nhận rằng đã đọc và đồng ý ${btn('o-dieukhoan', 'gc', 'Điều kiện điều khoản')} chia sẻ và bảo vệ dữ liệu cá nhân tại Ngân hàng PVcomBank`].map(t => `<li>${t}</li>`).join('')}</ol></div><div class="bar one">${nut('o-ly-ok', 'Đồng ý')}</div>`,
    'o-qr': () => `<div class="mayanh toi"><p class="qr-h">Vui lòng quét mã QR trên thẻ Căn cước Công dân của bạn</p><div class="khung vuong">${qr}<i class="tia"></i></div>${btn('na', 'tc', ico('butchi', 20) + 'Nhập thủ công')}</div>`,
    'o-nfc1': () => nfc('Bước 1: Đặt MẶT SAU của điện thoại tiếp xúc với chip của CCCD như hình hướng dẫn.', 'o-nfc1-ok'),
    'o-nfc2': () => nfc('Bước 2: Giữ CCCD cố định cho đến khi hoàn tất.', 'o-nfc2-ok', true),
    'o-video': () => `<div class="scroll xam vid">${vong('Quay video chân dung', '3/5', 60)}<img class="mat" src="assets/self.png" width="126" height="126" alt=""><div class="the3">${[['s1', 'Hình ảnh đủ ánh sáng, không bị mờ và lóa'], ['s2', 'Không đeo kính và đội mũ'], ['s3', 'Không đeo khẩu trang hoặc che khuôn mặt']].map(([i, t]) => `<div>${ico(i, 68, 'png')}<span>${t}</span></div>`).join('')}</div></div><div class="bar one plain">${nut('o-quay-ok', 'Bắt đầu quay video')}</div>`,
    'o-quay': () => `<div class="scroll quay">${vong('Quay video chân dung', '3/5', 60)}<div class="vtron"><img src="assets/self.png" width="230" height="230" alt=""><i></i></div><p>Vui lòng đưa khuôn mặt bạn<br>vào khung hình</p><p class="cl">Thời gian còn lại: <b id="cl">15s</b></p></div>`,
    'o-c06': () => `<div class="scroll cf xam dd-kq">${top('Xác thực thông tin định danh')}<div class="c06"><header><img src="assets/self.png" width="52" height="52" alt=""><img class="hh-c" src="assets/huyhieu.png" width="79" height="62" alt=""><b>${O_ND}</b><span>Số CCCD: ${O_CCCD}</span></header><p>Xác thực bởi Bộ Công An</p><dl>${[['Ngày sinh', '01/01/1990'], ['Giới tính', 'Nam'], ['Quốc tịch', 'Việt Nam'], ['Nơi cấp', 'Cục Cảnh sát QLHC về TTXH, Bộ Công an'], ['Ngày cấp', '01/01/2023'], ['Ngày hết hạn', '01/01/2033'], ['Nguyên quán', 'Hà Nội'], ['Thường trú', 'Cửa Nam, Hà Nội']].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div></div><div class="bar one plain">${nut('o-c06-ok', 'Xác nhận')}</div>`,

    'o-ks1': () => `<div class="scroll cf">${top('Ký số hợp đồng')}<p class="buoc">Bước 1: Tải xuống và kiểm tra hợp đồng</p><div class="pdfx"><i>PDF</i><span>HDTKK_CONG-TY-ABC_20052026.pdf</span>${btn('na', 'cta nhe', 'Xem hợp đồng')}</div></div><div class="bar one">${nut('o-ks1-ok', 'Tải xuống hợp đồng và tiếp tục')}</div>`,
    'o-ks2': () => `<div class="scroll cf">${top('Ký số hợp đồng', btn('o-tailai', 'link', 'Tải hợp đồng'))}<p class="buoc">Bước 2: Thực hiện ký số hợp đồng ${ico('infoxam', 20)}</p><div class="box hd"><b>Quý khách có thể sử dụng hai loại chữ ký số để thực hiện ký hợp đồng vừa tải xuống.</b><ul class="cham"><li>Ký bằng chữ ký số/Token hiện có</li><li>Đăng ký mua mới chữ ký số từ xa để ký số online. (Quý khách có thể truy cập đường link và mã QR dưới đây để truy cập vào APP của đối tác cung cấp chữ ký số từ xa)</li></ul></div>
      <h3 class="dam">Tải App đối tác, cung cấp CKS của PVCB</h3><div class="ba">${btn('o-misa', 'cta nhe', 'Misa')}${btn('na', 'cta nhe', 'VNPT')}${btn('na', 'cta nhe', 'Viettel')}</div><div class="tin dam2">${ico('infodam', 20)}<span>Quý khách cần có chữ ký số cá nhân trong tổ chức và Chữ ký số tổ chức để thực hiện ký kết hợp đồng</span></div></div><div class="bar one">${nut('o-ks2-ok', 'Xác nhận đã ký số')}</div>`,
    'o-ks3': () => { const t = X.S.o.ks === 2; return `<div class="scroll cf">${top('Ký số hợp đồng')}<p class="buoc">Bước 3: Tải lên hợp đồng đã ký số</p><div class="box kh"><b>Hợp đồng đã ký số</b><small>Định dạng: pdf</small>${t ? tep('hdks') : btn('ot-hdks', 'link', ico('tailen', 20) + 'Tải lên')}</div>
      ${t ? '<div class="cket">Bằng việc bấm vào nút tiếp tục Quý Khách xác nhận:<ul class="cham"><li>Đã đọc, hiểu và đồng ý với Điều khoản điều kiện mở tài khoản thanh toán trên kênh Ngân hàng số của Ngân hàng PVcomBank</li><li>Chữ ký số được ký trong "Giấy đề nghị kiêm hợp đồng mở và sử dụng tài khoản tổ chức" sẽ được sử dụng trong các giao dịch trực tuyến với Ngân hàng PVcomBank.</li></ul></div>' : ''}</div><div class="bar one">${t ? '' : btn('na', 'link xl', 'Xem lại hợp đồng')}${nut('o-ks3-ok', 'Tiếp tục', t)}</div>`; },
    'o-ht': () => `<div class="scroll ok"><img class="lg" src="assets/pvcombank.png" width="113" height="64" alt="PVcomBank"><div class="paper"><img class="ck" src="assets/check.png" width="58" height="58" alt=""><h2>Hoàn tất ký số hợp đồng và mở tài khoản</h2><time>16:20 - 20/05/2026</time><p class="loi g">Chúc mừng Quý khách đăng ký mở tài khoản thanh toán thành công. PVcomBank sẽ thực hiện xác minh hồ sơ thông tin của Quý khách trong vòng tối đa 02 giờ làm việc và phản hồi kết quả thông qua Mail/SMS đã đăng ký.</p></div></div><div class="bar one plain">${nut('o-ve', 'Về trang chủ')}</div>`,

    /* Kho ứng dụng và app đối tác: mô phỏng, không nhập được thông tin thật */
    'o-store': () => { const t = X.S.tai; return `<div class="scroll store">${cam}<div class="st-b">${veBiz('PVConnect BIZ')}</div><div class="st-h">${longmisa}<div><h1>MISA eSign</h1><p>Dịch vụ chữ ký số</p>${t === 2 ? btn('o-moapp', 'nhan', 'MỞ') : btn('o-nhan', 'nhan', 'NHẬN')}</div></div>
      <div class="st-s">${[['Xếp hạng', '4,4', '★★★★☆'], ['Tuổi', '4+', 'Tuổi'], ['Danh mục', '▣', 'Kinh doanh']].map(([a, b, c]) => `<div><small>${a}</small><b>${b}</b><span>${c}</span></div>`).join('')}</div>
      <div class="st-a"><div><p>${longmisa}<b>MISA eSign<small>DỊCH VỤ CHỮ KÝ SỐ</small></b></p><strong>Ký số trên<br>thiết bị di động</strong><ul>${['Hợp đồng lao động', 'Hợp đồng mua bán', 'Tờ khai thuế', 'Hoá đơn'].map(x => `<li>${x}<small>Chờ ký</small></li>`).join('')}</ul></div><div><strong class="nho">Đăng ký để ký<br>từ thiết bị</strong><ul><li>Đăng ký thiết bị</li></ul></div></div></div>
      <div class="st-n" aria-hidden="true">${['Hôm nay', 'Trò chơi', 'Ứng dụng', 'Arcade', 'Tìm kiếm'].map((x, i) => `<span${i ? '' : ' class="on"'}><i></i>${x}</span>`).join('')}</div>`; },

    'o-misa': () => { const m = X.S.misa, dau = `<div class="mi-l">${longmisa}<b>MISA eSign<small>DỊCH VỤ CHỮ KÝ SỐ</small></b></div>`;
      if (m === 'dn') return `<div class="scroll misa">${cam}${dau}<div class="mi-f">nguyenvana@example.com</div><div class="mi-f">••••••••</div>${btn('o-dn', 'mi-b', 'Đăng nhập')}<p class="mi-q">Quên mật khẩu?</p></div>`;
      if (m === 'xong') return `<div class="scroll misa">${cam}<div class="mi-ok"><i>${I.xong}</i><h2>Ký số thành công</h2><p>Tệp đã ký được lưu vào mục Tải về trên điện thoại.</p></div>${btn('o-vebiz', 'mi-b', 'Quay lại PVConnect BIZ')}</div>`;
      return `<div class="scroll misa ds">${cam}<h1>Tài liệu cần ký</h1><div class="mi-t"><i>PDF</i><div><b>HDTKK_CONG-TY-ABC_20052026.pdf</b><span>Hợp đồng mở tài khoản · Chờ ký</span></div></div><div class="mi-t cts"><div><span>Chứng thư số</span><b>${CONG_TY.ten}</b></div></div>${btn('o-ky', 'mi-b', 'Ký số')}</div>
        ${m === 'xn' ? `<div class="shade on vao"></div><div class="mi-s"><h2>Xác nhận ký số</h2><p>Tài liệu: HDTKK_CONG-TY-ABC_20052026.pdf</p><p>Yêu cầu hết hạn sau <b id="misa-d">60</b> giây</p><div>${btn('o-tcky', 'mi-b n', 'Từ chối')}${btn('o-dy', 'mi-b', 'Đồng ý')}</div></div>` : ''}`; }
  });
  function nhap1(t, k, a) { const [l, v, g] = O_O[k]; return `<div class="scroll xam">${top(t)}<div class="n1"><span>${l}</span>${btn('od-' + k, co(k) ? 'co' : '', co(k) ? v : g)}</div></div><div class="bar one">${nut(a, 'Tiếp tục', co(k))}</div>`; }
  function vong(t, n, p) { return `<div class="vong">${btn('back', 'ic', I.back, 'aria-label="Quay lại"')}<b>${t}</b><i style="--p:${p}%"><span>${n}</span></i></div>`; }
  function nfc(t, a, xong) { return `<div class="scroll nfc">${vong('Quét căn cước công dân', '2/5', 40)}<h2>${t}</h2><div class="nfc-a"><img src="assets/nfc.jpg" alt="">${xong ? `<i>${I.xong}</i>` : ''}</div></div><div class="bar one plain">${btn(a, 'cta xb', 'Bắt đầu')}</div>`; }

  Object.assign(SHEETS, {
    'o-loai': () => ['auto', `${shHead('Mở tài khoản')}<div class="opts o1">${btn('na', 'kind m', 'Tài khoản Hộ kinh doanh')}${btn('o-tochuc', 'kind m', 'Tài khoản Tổ chức')}</div>`],
    'o-mohinh': () => ['auto', `${shHead('Chọn mô hình quản lý tài khoản')}<div class="opts o1">${btn('o-mh-mot', 'kind d', '<b>Một vai trò</b><span>Người tạo lệnh và người duyệt là cùng một người (Điều kiện áp dụng: Là doanh nghiệp siêu nhỏ)</span>')}${btn('o-mh-hai', 'kind d', '<b>Hai vai trò</b><span>Người tạo lệnh và người duyệt là hai người khác nhau</span>')}</div>`],
    'o-cccd': () => { const s = X.S.o; return ['tall flush', `${shHead('CCCD/Căn cước của Người đại diện theo pháp luật')}<div class="sh-scroll"><p class="lead">Vui lòng kiểm tra và điền đầy đủ các thông tin dưới đây.</p>${s.anh ? `<div class="doi the2"><div><span>CCCD mặt trước</span>${the()}</div><div><span>CCCD mặt sau</span>${the(true)}</div></div>` : tep()}<div class="form">${san('Họ và tên', O_ND)}${san('Ngày sinh', '01/01/1990')}${san('Số CCCD/Căn cước', O_CCCD)}${doi(san('Ngày cấp', '01/01/2023'), `<div>${o('hhan')}${btn('o-vth', 'ck vth', '<i></i><span>Vô thời hạn</span>', `role="checkbox" aria-checked="${!!s.vth}"`)}</div>`)}${san('Nơi cấp', 'Bộ Công an')}${doi(san('Quốc tịch', 'Việt Nam'), o('cvu2'))}${san('Địa chỉ thường trú', O_DC)}${o('dcll')}${o('ttct')}${o('em2')}${o('sdt2')}</div></div><div class="chan">${nut('o-cc-ok', 'Xác nhận', du('cc'))}${s.anh ? btn('oc-ndd', 'cta phu', 'Chụp lại') : ''}</div>`]; },
    'o-luuy': () => ['tall flush', `${shHead('Lưu ý khi mở tài khoản, thẻ')}<div class="sh-scroll"><div class="anh">${ico('docup', 120, 'png')}</div><ul class="cham lon"><li>Khách hàng từ đủ 18 tuổi trở lên</li><li>Không sử dụng Giấy tờ tuỳ thân giả, không chính chủ. Khách hàng chịu hoàn toàn trách nhiệm trước pháp luật về thông tin đã cung cấp.</li><li>Không được cho thuê, cho mượn tài khoản hoặc sử dụng tài khoản để thực hiện các giao dịch bất hợp pháp.</li><li>Giữ bí mật thông tin, không cung cấp Tên truy cập, Mật khẩu, OTP, Chữ ký điện tử cho bên thứ ba để truy cập/xác thực giao dịch liên quan tới Tài khoản (không cung cấp cho nhân viên Ngân Hàng)</li><li>Đọc kỹ và tuân thủ <b class="xanh">Bản điều khoản điều kiện</b> về mở, sử dụng dịch vụ Tài khoản và bảo vệ dữ liệu cá nhân tại PVcomBank.</li></ul></div><div class="chan">${nut('o-hieu', 'Tôi đã hiểu')}</div>`],
    'o-dieukhoan': () => ['tall flush', `${shHead('Điều khoản điều kiện')}<div class="sh-scroll"><p class="lead">Nội dung điều khoản sẽ được cập nhật theo bản chính thức của ngân hàng.</p></div><div class="chan">${nut('close', 'Đóng')}</div>`],
    'o-cach': () => { const c = X.S.o.cach; return ['auto', `${shHead('Định danh trực tuyến')}<div class="fm">${[['cc', 'Căn cước công dân', 'Sử dụng thẻ căn cước công dân gắn chip trên thiết bị hỗ trợ NFC'], ['vn', 'Ứng dụng VNeID', 'Đăng ký tài khoản qua ứng dụng VNeID của Bộ Công An']].map(([k, t, d]) => btn('ok-' + k, 'fmt' + (c === k ? ' on' : ''), `<i></i><span><b>${t}</b><small>${d}</small></span>`, `role="radio" aria-checked="${c === k}"`)).join('')}</div>${nut('o-cach-ok', 'Tiếp tục')}`]; },
    'o-quet': () => { const x = X.S.tai; return ['auto quet', `<div class="ph"><img src="assets/quetthe.jpg" alt="">${x ? `<em>${I.xong}</em>` : ''}</div><h2>${x ? 'Quét dữ liệu thành công' : 'Sẵn sàng quét'}</h2><p>${x ? 'Vui lòng chuyển sang bước quay video chân dung để tiếp tục.' : 'Vui lòng đặt mặt sau của Căn cước công dân gần với mặt sau của điện thoại.'}</p>`]; }
  });

  /* ---------- Thao tác ---------- */
  /* Vẽ lại tại chỗ, giữ nguyên vị trí cuộn */
  function ve() {
    if (X.S.sheet === 'o-cccd') { const c = $('#sheet-layer .form'), t = document.createElement('div'); t.innerHTML = SHEETS['o-cccd']()[1]; if (c) { c.replaceWith($('.form', t)); $('#sheet-layer [data-act="o-cc-ok"]').disabled = !du('cc'); return; } }
    if (X.S.sheet) return drawSheet();
    const el = $('#screens').lastElementChild, y = $('.scroll', el)?.scrollTop || 0;
    el.innerHTML = SCREENS[X.S.screen](); if ($('.scroll', el)) $('.scroll', el).scrollTop = y;
  }
  /* Làm lần lượt, khoá bấm trong lúc chạy, xong thì báo cho bộ máy */
  const chay = (l, xong = advance) => { X.busy = true; let i = 0; const f = () => { if (i >= l.length) { X.busy = false; return xong(); } const [ms, g] = l[i++]; g(); after(ms, f); }; f(); return false; };
  const di = (m, a) => { go(m, a); return true; };
  const chup = () => { X.S.cam = 'truoc'; go('o-cam', 'fade');
    const chop = () => $('.khung')?.classList.add('duoc'), sau = () => { X.S.cam = 'sau'; ve(); };
    X.busy = true; after(1300, chop); after(2000, sau); after(3300, chop);
    after(4000, () => { X.S.cam = null; X.S.o.anh = 1; X.hist.pop(); go('o-hs', 'fade', true); after(260, () => { X.busy = false; sheet('o-cccd'); advance(); }); }); return false; };
  const demQuay = n => { const e = $('#cl'); if (e) e.textContent = n + 's'; };

  THEM.push((a, el, k, v) => {
    const S = X.S, s = S.o;
    if (k === 'od') { const l = oNhom(O_O[v][3]).filter(x => !co(x)); return chay(l.map(x => [170, () => { s.d.push(x); vua = x; ve(); vua = ''; }])); }
    if (k === 'ot') { s.dang = v; S.tuMan = S.screen; return di('o-tep'); }
    if (k === 'ox') { if (v === 'dkdn') { s.tep = 0; s.d = s.d.filter(x => O_O[x][3] !== 'dk'); } else if (v === 'hdks') s.ks = 1; else s.hs = s.hs.filter(x => x !== v); ve(); return true; }
    if (k === 'oc') { if (v === 'ndd') { sheet(null); return chup(); } s.hs.push(v); ve(); return true; }
    if (k === 'ok') { s.cach = v; drawSheet(); return true; }
    if (k !== 'o') return;
    switch (a) {
      /* Đăng nhập vào Trang chủ, ảnh đại diện ở Trang chủ đưa về lại đây. Nhớ người vừa đăng xuất để đăng nhập lại đúng người */
      case 'o-vao': X.doiMay(S.nguoiCu || 'lap', S.nguoiCu ? 'c-home' : 'home', 'vao'); return false;
      case 'o-avatar': { const duyet = S.screen === 'c-home'; X.doiMay('motk', 'o-login', 'ra'); if (duyet) X.S.nguoiCu = 'duyet'; return false; }
      case 'o-ddtk': return di('o-dkkd');
      case 'o-dangky': return di('o-intro');
      case 'o-mo': sheet('o-loai'); return true;
      case 'o-tab': return true;
      case 'o-tochuc': return di('o-dk');
      case 'o-huy': case 'o-ve': { S.o = O_DAU(); go('o-login', 'back', true); X.hist = []; return true; }
      case 'o-tep-ok': { const d = s.dang; s.dang = ''; X.hist.pop(); go(S.tuMan, 'back', true);
        if (d === 'dkdn') { s.tep = 1; vua = d; ve(); vua = ''; return true; }
        if (d === 'hdks') { s.ks = 2; vua = d; ve(); vua = ''; return true; }
        if (d === 'ndd') { s.anh = 0; after(380, () => { sheet('o-cccd'); advance(); }); return false; }
        const l = [d, ...O_HET.filter(x => x !== d && x !== 'ndd' && !s.hs.includes(x))];
        X.busy = true; after(420, () => chay(l.map(x => [130, () => { s.hs = O_HET.filter(y => y === x || s.hs.includes(y)); vua = x; ve(); vua = ''; }]), () => { toast('Demo đã điền sẵn các tệp còn lại', true); advance(); })); return false; }
      case 'o-dk-ok': S.otp = 'dk'; return di('o-otp');
      case 'o-ma': return chay([...'124689'].map((c, i) => [110, () => { const b = $('#oma').children[i]; b.textContent = c; b.className = 'co'; }]).concat([[260, () => {}]]), () => {
        const t = S.otp; if (t === 'dd') { sheet('o-luuy'); return advance(); }
        S.otp = null; go(t === 'dk' ? 'o-fatca' : 'o-ks1', 'fwd', true); advance(); });
      case 'o-cuon': { const c = $('.fatca'); X.busy = true; c.scrollTo({ top: c.scrollHeight, behavior: 'smooth' }); after(700, () => { c.scrollTop = c.scrollHeight; X.busy = false; docHet(); advance(); }); return false; }
      case 'o-tick': s.tick = s.tick ? 0 : 1; el.setAttribute('aria-checked', !!s.tick); $('[data-act="o-dongy"]').disabled = !(s.doc && s.tick); return true;
      case 'o-dongy': return di('o-tt');
      case 'o-mh': sheet('o-mohinh'); return true;
      case 'o-mh-hai': case 'o-mh-mot': s.mh = a.slice(5); vua = 'mh'; sheet(null); ve(); vua = ''; return true;
      case 'o-tt-ok': return di('o-tc');
      case 'o-tc-ok': return di('o-hs');
      case 'o-cc-ok': s.hs = O_HET.filter(x => x === 'ndd' || s.hs.includes(x)); sheet(null); ve(); return true;
      case 'o-vth': s.vth = s.vth ? 0 : 1; s.d = s.d.filter(k => k !== 'hhan'); ve(); return true;
      case 'o-hs-ok': return di('o-vt');
      case 'o-vt-ok': go('o-cho', 'fwd', true); X.hist = ['o-login']; return true;
      case 'o-ddngay': return di('o-dkkd');
      case 'o-kk-ok': return di('o-sdt');
      case 'o-sd-ok': S.otp = 'dd'; return di('o-otp');
      case 'o-hieu': S.otp = null; X.hist = ['o-login', 'o-dkkd', 'o-sdt']; go('o-ktra', 'fwd', true); return true;
      case 'o-kt-ok': return di('o-ly');
      case 'o-dieukhoan': sheet('o-dieukhoan'); return true;
      case 'o-ly-ok': sheet('o-cach'); return true;
      case 'o-cach-ok': if (s.cach === 'vn') { toast('Nhánh VNeID chưa có trên thiết kế'); return true; }
        go('o-qr', 'fade', true); X.busy = true; after(2300, () => $('.khung')?.classList.add('duoc')); after(2900, () => { X.busy = false; X.hist = ['o-ktra', 'o-ly']; go('o-nfc1', 'fade', true); advance(); }); return false;
      case 'o-nfc1-ok': return di('o-nfc2');
      case 'o-nfc2-ok': S.tai = 0; sheet('o-quet'); X.busy = true; after(1700, () => { S.tai = 1; drawSheet(); }); after(3300, () => { X.busy = false; S.tai = 0; go('o-video'); advance(); }); return false;
      case 'o-quay-ok': go('o-quay', 'fade', true); X.busy = true; for (let i = 1; i <= 15; i++) after(i * 230, () => demQuay(15 - i)); after(3700, () => { X.busy = false; go('o-c06', 'fwd', true); X.hist = ['o-ktra', 'o-ly']; advance(); }); return false;
      case 'o-c06-ok': S.otp = 'ks'; return di('o-otp');
      case 'o-ks1-ok': s.ks = 1; go('o-ks2'); toast('Đã tải hợp đồng về điện thoại', true); return true;
      case 'o-tailai': toast('Đã tải hợp đồng về điện thoại', true); return true;
      case 'o-misa': return di('o-store', 'app');
      case 'o-nhan': S.tai = 1; el.className = 'tron'; el.innerHTML = '<i></i>'; el.setAttribute('aria-label', 'Đang tải'); X.busy = true; after(2100, () => { X.busy = false; S.tai = 2; ve(); advance(); }); return false;
      case 'o-moapp': S.misa = 'dn'; return di('o-misa', 'app');
      case 'o-dn': X.busy = true; el.innerHTML = '<i class="spin"></i>'; after(800, () => { X.busy = false; S.misa = 'ds'; ve(); advance(); }); return false;
      case 'o-ky': S.misa = 'xn'; ve(); { const d = n => { const e = $('#misa-d'); if (e && n >= 0) { e.textContent = n; after(1000, () => d(n - 1)); } }; d(60); } return true;
      case 'o-tcky': S.misa = 'ds'; ve(); return true;
      case 'o-dy': DUNG_CHUNG.quet(() => { S.misa = 'xong'; ve(); advance(); }); return false;
      case 'o-vebiz': X.hist = ['o-ks1']; go('o-ks2', 'appve', true); return true;
      case 'o-ks2-ok': return di('o-ks3');
      case 'o-ks3-ok': go('o-ht', 'fwd', true); X.hist = []; return true;
    }
  });
  function docHet() { if (X.S.o.doc) return; X.S.o.doc = 1; $('.cuon')?.remove(); $('[data-act="o-dongy"]').disabled = !X.S.o.tick; }
  /* Tự cuộn tới cuối cũng tính là đã xem hết */
  document.addEventListener('scroll', e => { const c = e.target; if (X.S.screen === 'o-fatca' && !X.busy && c.classList?.contains('fatca') && c.scrollTop + c.clientHeight >= c.scrollHeight - 24 && !X.dan()) docHet(); }, true);
});

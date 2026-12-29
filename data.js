/* Dữ liệu demo. Sửa lời và số ở đây, không đụng tới app.js.
   Mọi số liệu là MINH HOẠ, không phải dữ liệu khách hàng thật. */

const CONG_TY = {
  nguoiDung: 'Nguyễn Văn A',
  ten: 'CONG TY ABC',
  mst: '0108654321',
  diaChi: '22 Ngô Quyền, Cửa Nam, Hà Nội'
};

const TAI_KHOAN = [
  { so: '9999 8888 6666', ten: CONG_TY.ten, du: 10000000000, nhom: 'Tài khoản thanh toán' },
  { so: '2341 0987 7642', ten: CONG_TY.ten, du: 1040000000, nhom: 'Tài khoản thanh toán' },
  { so: '2341 0987 9911', ten: CONG_TY.ten, du: 10400000, nhom: 'Tài khoản thấu chi' }
];

/* ky rỗng nghĩa là khoản nộp chưa có kỳ thuế, người lập phải tự chọn */
const KHOAN_NOP = [
  { ma: 'JF24686222', ky: '', no: 200000000, chuong: '246', muc: '6789' },
  { ma: 'JF24686789', ky: '04/2026', no: 100000000, chuong: '246', muc: '6789' },
  { ma: 'JF24686801', ky: '', no: 100000000, chuong: '246', muc: '6789' },
  { ma: 'JF24686815', ky: '04/2026', no: 150000000, chuong: '246', muc: '6789' },
  { ma: 'JF24686827', ky: '03/2026', no: 80000000, chuong: '246', muc: '6789' },
  { ma: 'JF24686834', ky: '03/2026', no: 60000000, chuong: '246', muc: '6789' },
  { ma: 'JF24686846', ky: '02/2026', no: 45000000, chuong: '246', muc: '6789' }
];

/* Lệ phí trước bạ: mỗi lần chỉ chọn một khoản */
const KHOAN_XE = [
  { ma: 'JF24687101', ky: '', no: 100000000, toKhai: '6789A38131902', soMay: '6789A38131902', soKhung: '33333DSDS902', dacDiem: 'Moto 2 bánh, nhãn hiệu Honda, BKS 29K 999.29' },
  { ma: 'JF24687118', ky: '04/2026', no: 100000000, toKhai: '6789A38131917', soMay: '6789A38131917', soKhung: '33333DSDS917', dacDiem: 'Moto 2 bánh, nhãn hiệu Honda, BKS 29K 999.31' },
  { ma: 'JF24687125', ky: '', no: 100000000, toKhai: '6789A38131924', soMay: '6789A38131924', soKhung: '33333DSDS924', dacDiem: 'Moto 2 bánh, nhãn hiệu Honda, BKS 29K 999.38' },
  { ma: 'JF24687132', ky: '04/2026', no: 100000000, toKhai: '6789A38131931', soMay: '6789A38131931', soKhung: '33333DSDS931', dacDiem: 'Moto 2 bánh, nhãn hiệu Honda, BKS 29K 999.45' }
].map(k => ({ ...k, loai: 'xe', chuong: '246', muc: '6789' }));
const KHOAN_DAT = [
  { ma: 'JF24688201', ky: '', no: 100000000, hoSo: '2312312312', chuyenNhuong: '31231231231AA', thua: '2A1', banDo: '231311AA' },
  { ma: 'JF24688218', ky: '04/2026', no: 100000000, hoSo: '2312312329', chuyenNhuong: '31231231248AA', thua: '2A2', banDo: '231311AA' },
  { ma: 'JF24688225', ky: '', no: 100000000, hoSo: '2312312336', chuyenNhuong: '31231231255AA', thua: '2A3', banDo: '231311AA' },
  { ma: 'JF24688232', ky: '04/2026', no: 100000000, hoSo: '2312312343', chuyenNhuong: '31231231262AA', thua: '2A4', banDo: '231311AA' }
].map(k => ({ ...k, loai: 'dat', chuong: '246', muc: '6789', han: '20/10/2026' }));

/* Khoản đã nộp, dùng cho phần tra cứu chứng từ */
const KHOAN_DA_NOP = [
  { ma: 'JF24685102', ky: '04/2026', no: 200000000 },
  { ma: 'JF24685118', ky: '04/2026', no: 100000000 },
  { ma: 'JF24687050', ky: '12/2024', no: 300000000, loai: 'xe', toKhai: '6789A38130877', soMay: '6789A38130877', soKhung: '33333DSDS877', dacDiem: 'Moto 2 bánh, nhãn hiệu Honda, BKS 29K 998.12' },
  { ma: 'JF24685040', ky: '12/2024', no: 300000000 }
].map(k => ({ chuong: '246', muc: '6789', ...k }));

/* Mỗi nhóm khoản nộp một bộ chữ, đúng theo Figma */
const NHOM_THUE = {
  noidia: { ds: KHOAN_NOP, tieuDe: 'Chọn tối đa 5 danh mục thuế mà quý khách muốn nộp', dan: 'PVcomBank đã sắp xếp các khoản thuế theo thứ tự ưu tiên từ Tổng cục Thuế. Quý khách vui lòng chọn tối đa 5 danh mục mỗi lần.', goi: 'Nhập mã định danh khoản nộp', loaiThue: 'Thuế nội địa', khongDau: 'Thue noi dia', dichVu: 'Thanh toán thuế nội địa', tong: 'Tổng số tiền thanh toán', muc: 'Thông tin thuế nội địa', tim: 'Nhập mã định danh khoản nộp quý khách muốn tìm kiếm' },
  xe: { ds: KHOAN_XE, motKhoan: true, goi: 'Nhập mã hồ sơ', tim: 'Nhập số tờ khai quý khách muốn tìm kiếm' },
  dat: { ds: KHOAN_DAT, motKhoan: true, goi: 'Nhập số tờ khai', tim: 'Nhập mã hồ sơ quý khách muốn tìm kiếm' }
};
for (const k of ['xe', 'dat']) Object.assign(NHOM_THUE[k], { tieuDe: 'Chọn danh mục thuế mà quý khách muốn nộp', dan: 'Thứ tự các khoản thuế phải nộp đã được sắp xếp theo mức độ ưu tiên khoản nộp của cục thuế', loaiThue: 'Lệ phí trước bạ', khongDau: 'Le phi truoc ba', dichVu: 'Thanh toán lệ phí trước bạ', tong: 'Số tiền thanh toán', muc: 'Thông tin lệ phí trước bạ' });

/* Chứng từ của các giao dịch đã duyệt */
const NOI_THU = 'Phường Kinh Bắc - Thuế cơ sở 7 Tỉnh Bắc Ninh';
const CHUNG_TU = [
  { id: 'FT93918834332', nhom: 'Hôm nay', ngay: '20/05/2026', ten: 'Thuế nội địa', khoan: ['JF24685102', 'JF24685118'], tk: 0 },
  { id: 'FT93918834158', nhom: '30/12/2024', ngay: '30/12/2024', ten: 'Lệ phí trước bạ oto, xe máy', khoan: ['JF24687050'], tk: 0 },
  { id: '1993918834332', nhom: '30/12/2024', ngay: '30/12/2024', ten: 'Thuế nội địa', khoan: ['JF24685040'], tk: 1 }
];
const MAT_KHAU_TEP = 'passwordpvcb@';

const NHOM_NGAN_SACH = [
  ['7111 - Kho bạc nhà nước', '1102', '2323 - Tổng cục thuế', '2233'],
  ['7112 - Kho bạc nhà nước Hà Nội', '1103', '2324 - Cục thuế Hà Nội', '2234'],
  ['7113 - Kho bạc nhà nước Bắc Ninh', '1104', '2325 - Cục thuế Bắc Ninh', '2235']
].map(([kb, tk, cq, db]) => ([
  ['Kho bạc nhà nước thu', kb],
  ['Tài khoản thu ngân sách nhà nước', tk],
  ['Cơ quan thu thuế', cq],
  ['Mã địa bàn hành chính', db]
]));

const THONG_TIN_THUE = [
  ['Kho bạc nhà nước thu', '7111 - Kho bạc nhà nước'],
  ['Tài khoản thu ngân sách nhà nước', '1102'],
  ['Cơ quan thu thuế', '2323 - Tổng cục thuế'],
  ['Mã địa bàn hành chính', '2233']
];

const THU_NSNN = [
  ['Kho bạc nhà nước thu', '7111 - Kho bạc nhà nước'],
  ['Tài khoản thu NSNN', 'Thu ngân sách nhà nước'],
  ['Ngân hàng ủy nhiệm thu', 'Ngân hàng TMCP Đại chúng Việt Nam'],
  ['Cơ quan thu', '1056137 - Chi cục Thuế'],
  ['Mã địa bàn hành chính', '10100']
];

/* Rule nội dung do PO quy định: IBMB, mã và tên kho bạc, loại thuế, kỳ thuế, ID khoản nộp, số tiền.
   Lệnh gộp nhiều khoản thì mỗi khoản một dòng. */
const KHO_BAC_KHONG_DAU = '7111-Kho bac nha nuoc';
const noiDungKhoan = (ma, ky, tien, loai) => `IBMB KB ${KHO_BAC_KHONG_DAU} ${NHOM_THUE[loai].khongDau} ${ky} ${ma} ${tien}`;

const GIAO_DICH = { ma: '123456677', luc: '16:20 - 20/05/2026' };

/* mau: d là một chữ số người dùng nhập, phần còn lại tự điền. dien: giá trị demo điền hộ khi bấm vào ô */
const LOAI_KY = {
  phatsinh: { ten: 'Nộp thuế theo lần phát sinh', phu: 'Ghi theo ngày nộp hồ sơ thuế', hoi: 'Ngày phát sinh nộp thuế của quý khách là ngày nào?', luuy: 'Lưu ý: Ghi theo ngày nộp hồ sơ thuế', goi: 'DD/MM/YYYY', mau: 'dd/dd/dddd', dien: '18/05/2026' },
  quyetdinh: { ten: 'Nộp thuế theo quyết định/ thông báo', phu: 'Ghi theo ngày trên quyết định thông báo', hoi: 'Ngày nộp thuế trên quyết định/thông báo của quý khách là gì?', luuy: 'Lưu ý: Ghi theo ngày trên quyết định thông báo', goi: 'DD/MM/YYYY', mau: 'dd/dd/dddd', dien: '18/05/2026' },
  thang: { ten: 'Nộp thuế theo tháng', hoi: 'Quý khách muốn nộp thuế vào tháng nào?', goi: 'MM/YYYY', mau: 'dd/dddd', dien: '04/2026' },
  quy: { ten: 'Nộp thuế theo quý', hoi: 'Quý khách muốn nộp thuế vào quý nào?', luuy: 'Lưu ý: Qx Gồm Q1, Q2, Q3, Q4', goi: 'QX/YYYY', mau: 'Qd/dddd', dien: 'Q2/2026' },
  kynop: { ten: 'Nộp thuế theo kỳ nộp trong năm', hoi: 'Quý khách muốn nộp thuế theo kỳ nộp trong năm nào?', luuy: 'Lưu ý: Kx Gồm K1, K2', goi: 'KX/YYYY', mau: 'Kd/dddd', dien: 'K1/2026' },
  nam: { ten: 'Nộp thuế theo năm', hoi: 'Quý khách muốn nộp thuế theo năm nào?', goi: '00/CN/YYYY', mau: '00/CN/dddd', dien: '00/CN/2026' },
  quyettoan: { ten: 'Nộp thuế theo quyết toán năm', hoi: 'Quý khách muốn nộp thuế theo quyết toán trong năm nào?', goi: '00/QT/YYYY', mau: '00/QT/dddd', dien: '00/QT/2025' },
  truocba: { an: true, hoi: 'Ngày phát sinh nộp thuế của quý khách là ngày nào?', luuy: 'Lưu ý: Ghi theo ngày phát sinh', goi: 'DD/MM/YY', mau: 'dd/dd/dd', dien: '18/05/26' }
};

const DICH_VU = [
  ['Quản lý phê duyệt', [['dscho', 'Danh sách<br>chờ duyệt'], ['nhatky', 'Nhật ký<br>phê duyệt']]],
  ['Dịch vụ tài khoản', [['motk', 'Mở thêm<br>tài khoản'], ['taoqr', 'Tạo QR'], ['giaybao', 'Xuất giấy<br>báo nợ/có'], ['saoke', 'Sao kê<br>tài khoản'], ['saokedk', 'Sao kê<br>định kỳ'], ['nhieusohieu', 'Tài khoản<br>nhiều số hiệu'], ['qrban', 'QR<br>bán hàng']]],
  ['Dịch vụ chuyển tiền', [['chuyen', 'Chuyển tiền'], ['quetqr', 'Quét QR'], ['dinhky', 'Chuyển tiền<br>định kỳ'], ['nhatky', 'Nhật ký<br>chuyển tiền']]],
  ['Dịch vụ thanh toán', [['hoadon', 'Thanh toán<br>hoá đơn'], ['thue', 'Nộp thuế', 'svc-thue'], ['naptien', 'Nạp tiền<br>điện thoại']]],
  ['Dịch vụ khác', [['tiengui', 'Tiền gửi<br>trực tuyến'], ['quocte', 'Thanh toán<br>quốc tế'], ['motk', 'Tín dụng']]]
];

const DICH_VU_TRANG_CHU = [['thue', 'Nộp thuế', 'svc-thue'], ['hoadon', 'Thanh toán<br>hoá đơn'], ['tiengui', 'Tiền gửi<br>trực tuyến'], ['nhatky', 'Nhật ký<br>phê duyệt'], ['quocte', 'Thanh toán<br>quốc tế'], ['naptien', 'Nạp tiền<br>điện thoại']];

/* Luồng xem theo bước.
   s: mã màn, t: tên bước, d: điều cần để ý, h: gợi ý cho từng thao tác,
   Chỉ giữ thao tác đưa luồng đi tiếp. Việc phụ như tìm kiếm, xem chi tiết, lọc, đổi tài khoản thì bấm được nhưng không gợi ý.
   a: các thao tác phải bấm lần lượt, để rỗng thì màn tự kết thúc luồng sau vài giây, cham: chờ bấy nhiêu ms rồi mới cuộn tới chỗ cần bấm, st: trạng thái khi bước bắt đầu (cộng dồn). */
const FLOWS = {
  thue: {
    title: 'Nộp thuế nội địa', nhap: 'JF24686789',

    groups: [['Vào dịch vụ', 0, 3], ['Chọn khoản nộp', 4, 5], ['Kỳ thuế', 6, 8], ['Tạo lệnh', 9, 11]],
    steps: [
      { s: 'T-01', t: 'Trang chủ', d: 'Nộp thuế nằm ngay ô đầu tiên của lối tắt.', h: ['Bấm Nộp thuế'], a: ['svc-thue'], st: { screen: 'home' } },
      { s: 'T-03', t: 'Chọn dịch vụ thuế', d: 'Nộp thuế và tra cứu chứng từ tách riêng ngay từ đầu.', h: ['Bấm Thanh toán thuế'], a: ['opt-thue'], st: { screen: 'dichvuthue' } },
      { s: 'T-04', t: 'Chọn loại thuế', d: 'Có thể chọn loại thuế, hoặc tìm thẳng bằng mã.', h: ['Bấm Thanh toán thuế nội địa'], a: ['opt-noidia'], st: { screen: 'loaithue' } },
      { s: 'T-05', t: 'Chọn nơi thu', d: 'Kế toán chọn nơi thu trước, rồi mới thấy các khoản nộp.', h: ['Bấm nhóm đầu tiên'], a: ['grp-0'], st: { screen: 'nhom' } },
      { s: 'T-06', t: 'Danh sách khoản nộp', d: 'Chọn được tối đa 5 khoản mỗi lần. Có sẵn mã thì tìm ngay ở ô tìm kiếm.', h: ['Chọn khoản đầu tiên'], a: ['pick-JF24686222'], st: { screen: 'danhsach' } },
      { s: 'T-07', t: 'Chọn thêm khoản thứ hai', d: 'Tổng tiền cập nhật ngay ở cuối màn.', h: ['Chọn khoản thứ hai'], a: ['pick-JF24686789'], st: { picked: ['JF24686222'] } },
      { s: 'T-12', t: 'Khoản còn thiếu kỳ thuế', d: 'Chữ xanh cho biết khoản nào còn thiếu kỳ thuế.', h: ['Bấm Chọn kỳ thuế'], a: ['ky-JF24686222'], st: { picked: ['JF24686222', 'JF24686789'] } },
      { s: 'T-13', t: 'Chọn loại kỳ thuế', d: 'Có bảy cách ghi kỳ thuế, tuỳ loại hồ sơ.', h: ['Chọn theo lần phát sinh'], a: ['loai-phatsinh'], st: { sheet: 'loaiky', target: 'JF24686222' } },
      { s: 'T-14', t: 'Nhập ngày phát sinh', d: 'Ngày hợp lệ thì nút Xác nhận mới mở.', h: ['Bấm ô ngày', 'Bấm Xác nhận'], a: ['ngay', 'ky-ok'], st: { sheet: 'nhapky', kyType: 'phatsinh', kyVal: '' } },
      { s: 'T-17', t: 'Kiểm lại lần cuối', d: 'Đổi được tài khoản nguồn ngay trên tổng tiền nộp.', h: ['Bấm Tiếp tục'], a: ['tiep'], st: { sheet: null, ky: { JF24686222: '18/05/2026' } } },
      { s: 'T-18', t: 'Xác nhận', d: 'Toàn bộ thông tin của lệnh nằm trên một màn để kiểm lại.', h: ['Bấm Xác nhận'], a: ['xacnhan'], st: { screen: 'xacnhan' } },
      { s: 'T-19', t: 'Tạo lệnh thành công', d: 'Lệnh đã tạo, nhưng thuế chưa được nộp.', h: [], a: [], st: { screen: 'thanhcong', created: true } }
    ]
  }
};

/* Các bước cuối giống nhau ở mọi luồng tạo lệnh */
const buocCuoi = (ma, ky, d) => [
  { t: 'Kiểm lại lần cuối', d: 'Khoản nộp, tài khoản và tổng tiền cùng nằm trên một màn.', h: ['Bấm Tiếp tục'], a: ['tiep'], st: { sheet: null, ky: { [ma]: ky } } },
  { t: 'Xác nhận', d, h: ['Bấm Xác nhận'], a: ['xacnhan'], st: { screen: 'xacnhan' } },
  { t: 'Tạo lệnh thành công', d: 'Lệnh đã tạo và chờ người duyệt, tiền chưa được nộp.', h: [], a: [], st: { screen: 'thanhcong', created: true } }
];
const buocNgay = (ky, kyType) => ({ t: 'Nhập ngày phát sinh', d: 'Ngày hợp lệ thì nút Xác nhận mới mở.', h: ['Bấm ô ngày', 'Bấm Xác nhận'], a: ['ngay', 'ky-ok'], st: { sheet: 'nhapky', kyType, kyVal: '' } });
const danhSo = (ma, l) => l.map((b, i) => ({ s: `${ma}-${String(i + 1).padStart(2, '0')}`, ...b }));

function luongTruocBa(loai, ma, tien, title, chiTiet) {
  return {
    title, nhap: ma,
    groups: [['Chọn loại lệ phí', 0, 1], ['Chọn khoản nộp', 2, 2], ['Kỳ thuế', 3, 4], ['Tạo lệnh', 5, 7]],
    steps: danhSo(tien, [
      { t: 'Chọn loại thuế', d: 'Lệ phí trước bạ đi thành luồng riêng, không cần chọn nơi thu.', h: ['Bấm Thanh toán lệ phí trước bạ'], a: ['opt-truocba'], st: { screen: 'loaithue' } },
      { t: 'Chọn loại lệ phí', d: 'Xe và nhà đất có hồ sơ khác nhau nên tách làm hai.', h: [loai === 'xe' ? 'Bấm Lệ phí trước bạ oto, xe máy' : 'Bấm Lệ phí trước bạ nhà đất'], a: ['opt-' + loai], st: { sheet: 'lephi' } },
      { t: 'Danh sách khoản nộp', d: 'Mỗi lần chỉ nộp được một khoản lệ phí trước bạ. ' + chiTiet, h: ['Chọn khoản đầu tiên'], a: ['pick-' + ma], st: { sheet: null, screen: 'danhsach', kind: loai } },
      { t: 'Khoản còn thiếu kỳ thuế', d: 'Chưa có kỳ thuế thì chưa đi tiếp được.', h: ['Bấm Chọn kỳ thuế'], a: ['ky-' + ma], st: { picked: [ma], target: ma } },
      { ...buocNgay('', 'truocba'), d: 'Lệ phí trước bạ chỉ ghi theo ngày phát sinh, không phải chọn loại kỳ.' },
      ...buocCuoi(ma, '18/05/26', 'Toàn bộ thông tin của lệnh nằm trên một màn để kiểm lại.')
    ])
  };
}
FLOWS['truoc-ba-xe'] = luongTruocBa('xe', 'JF24687101', 'X', 'Lệ phí trước bạ ô tô, xe máy', 'Xem chi tiết để đối chiếu số máy, số khung.');
FLOWS['truoc-ba-dat'] = luongTruocBa('dat', 'JF24688201', 'D', 'Lệ phí trước bạ nhà đất', 'Xem chi tiết để đối chiếu thửa đất, tờ bản đồ.');

function luongTim(loai, ma, tien, title) {
  const nd = loai === 'noidia', tu = nd ? 'mã định danh' : loai === 'xe' ? 'số tờ khai' : 'mã hồ sơ';
  const nhap = nd ? ma : NHOM_THUE[loai].ds[0][loai === 'xe' ? 'toKhai' : 'hoSo'];
  const n = nd ? 1 : 0;
  return {
    title, nhap,
    groups: [['Tìm khoản nộp', 0, 3], ['Kỳ thuế', 4, 5 + n], ['Tạo lệnh', 6 + n, 8 + n]],
    steps: danhSo(tien, [
      { t: 'Chọn loại thuế', d: 'Có sẵn mã thì đi thẳng, bỏ qua danh sách.', h: ['Bấm Tìm kiếm mã định danh khoản nộp'], a: ['opt-tim'], st: { screen: 'loaithue' } },
      { t: 'Chọn loại cần tìm', d: 'Thuế nội địa tìm theo mã khoản nộp, lệ phí trước bạ tìm theo hồ sơ.', h: [nd ? 'Bấm Tìm kiếm thuế nội địa' : 'Bấm Tìm kiếm lệ phí trước bạ'], a: [nd ? 'opt-tim-noidia' : 'opt-tim-truocba'], st: { screen: 'timloai' } },
      { t: 'Nhập ' + tu, d: loai === 'dat' ? 'Đổi tab thì tiêu đề đổi theo loại mã cần nhập.' : `Chỉ cần ${tu}, không phải chọn nơi thu.`, h: [...(loai === 'dat' ? ['Chọn tab Lệ phí nhà đất'] : []), 'Bấm ô tìm kiếm', 'Bấm Tìm kiếm'], a: [...(loai === 'dat' ? ['lp-dat'] : []), 'tim-q', 'tim-go'], st: { screen: 'tim', kind: nd ? 'noidia' : 'xe' } },
      { t: 'Kết quả tìm kiếm', d: 'Đủ thông tin để biết đúng khoản cần nộp.', h: ['Bấm Thanh toán'], a: ['tt-' + ma], st: { kind: loai, q: nhap, found: true } },
      { t: 'Kiểm tra khoản nộp', d: 'Kỳ thuế màu xanh là chỗ sửa được.', h: ['Bấm vào kỳ thuế'], a: ['ky-' + ma], st: { screen: 'mot', picked: [ma], target: ma } },
      ...(nd ? [{ t: 'Chọn loại kỳ thuế', d: 'Có bảy cách ghi kỳ thuế, tuỳ loại hồ sơ.', h: ['Chọn theo lần phát sinh'], a: ['loai-phatsinh'], st: { sheet: 'loaiky' } }] : []),
      buocNgay('', nd ? 'phatsinh' : 'truocba'),
      ...buocCuoi(ma, nd ? '18/05/2026' : '18/05/26', 'Toàn bộ thông tin của lệnh nằm trên một màn để kiểm lại.')
    ])
  };
}
FLOWS['tim-noi-dia'] = luongTim('noidia', 'JF24686789', 'N', 'Tìm khoản thuế nội địa');
FLOWS['tim-xe'] = luongTim('xe', 'JF24687101', 'TX', 'Tìm lệ phí ô tô, xe máy');
FLOWS['tim-dat'] = luongTim('dat', 'JF24688201', 'TD', 'Tìm lệ phí nhà đất');

FLOWS['chung-tu'] = {
  title: 'Tra cứu chứng từ thuế',
  groups: [['Tìm giao dịch', 0, 2], ['Tải chứng từ', 3, 6]],
  steps: danhSo('C', [
    { t: 'Trang chủ', d: 'Tra cứu chứng từ nằm chung lối vào với nộp thuế.', h: ['Bấm Nộp thuế'], a: ['svc-thue'], st: { screen: 'home' } },
    { t: 'Chọn dịch vụ thuế', d: 'Tra cứu tách riêng khỏi thanh toán.', h: ['Bấm Tra cứu chứng từ thuế'], a: ['opt-chungtu'], st: { screen: 'dichvuthue' } },
    { t: 'Danh sách giao dịch', d: 'Giao dịch gom theo ngày, mới nhất ở trên. Cần thu hẹp thì dùng bộ lọc.', h: ['Bấm vào giao dịch đầu tiên'], a: ['gd-FT93918834332'], st: { screen: 'tracuu' } },
    { t: 'Chi tiết giao dịch', d: 'Có đủ người nộp, nơi thu, khoản nộp và trạng thái duyệt.', h: ['Bấm Tải chứng từ'], a: ['taict'], st: { screen: 'chitietgd', gd: 'FT93918834332' } },
    { t: 'Chọn định dạng', d: 'Bản có chữ ký số có giá trị pháp lý.', h: ['Chọn PDF có chữ ký số', 'Bấm Xác nhận'], a: ['fmt-kyso', 'tai-ok'], st: { sheet: 'taixuong', fmt: 'thuong' } },
    { t: 'Lưu vào điện thoại', d: 'Đây là màn lưu tệp có sẵn của điện thoại.', h: ['Bấm Lưu'], a: ['luu'], st: { sheet: null, screen: 'luutep', fmt: 'kyso', tuMan: 'chitietgd' } },
    { t: 'Mật khẩu mở tệp', d: 'Bản ký số cần mật khẩu. Sao chép được ngay, và mật khẩu cũng nằm trong tên tệp.', h: ['Bấm Đã hiểu để kết thúc'], a: ['modal-ok'], st: { screen: 'chitietgd', modal: 'matkhau' } }
  ])
};
FLOWS['chung-tu-nhieu'] = {
  title: 'Tải nhiều chứng từ',
  groups: [['Chọn giao dịch', 0, 1], ['Tải chứng từ', 2, 3]],
  steps: danhSo('CN', [
    { t: 'Chọn nhiều giao dịch', d: 'Chọn từng giao dịch, hoặc chọn tất cả một lần.', h: ['Bấm Chọn tất cả'], a: ['chonhet'], st: { screen: 'tracuu' } },
    { t: 'Tải cùng lúc', d: 'Số giao dịch đang chọn hiện ngay trên nút.', h: ['Bấm Tải chứng từ'], a: ['taict'], st: { chon: CHUNG_TU.map(g => g.id) } },
    { t: 'Chọn định dạng', d: 'Bản thông thường chỉ dùng để đối chiếu nội bộ.', h: ['Bấm Xác nhận'], a: ['tai-ok'], st: { sheet: 'taixuong', fmt: 'thuong' } },
    { t: 'Lưu vào điện thoại', d: 'Bản thông thường không có mật khẩu, chỉ báo đã tải xong.', h: ['Bấm Lưu để kết thúc'], a: ['luu'], st: { sheet: null, screen: 'luutep', tuMan: 'tracuu' } }
  ])
};

/* Bốn luồng con của Nộp thuế, đúng tên trên app. Luồng có nhiều loại thì đổi loại bên trong */
Object.entries({ 'truoc-ba-xe': 'Ô tô, xe máy', 'truoc-ba-dat': 'Nhà đất', 'tim-noi-dia': 'Nội địa', 'tim-xe': 'Xe', 'tim-dat': 'Nhà đất', 'chung-tu': 'Một giao dịch', 'chung-tu-nhieu': 'Nhiều giao dịch' }).forEach(([k, v]) => { FLOWS[k].loai = v; });
const DS_LUONG = [
  ['Thanh toán thuế nội địa', ['thue']],
  ['Thanh toán lệ phí trước bạ', ['truoc-ba-xe', 'truoc-ba-dat']],
  ['Tìm kiếm mã định danh', ['tim-noi-dia', 'tim-xe', 'tim-dat']],
  ['Tra cứu chứng từ thuế', ['chung-tu', 'chung-tu-nhieu']]
];

/* ---------- Vai người dùng. Nộp thuế có hai người, mỗi người một điện thoại. Mở tài khoản chỉ có một người vừa nhập vừa duyệt ---------- */
const DICH_VU_DEMO = { thue: { ten: 'Nộp thuế' }, mtk: { ten: 'Mở tài khoản' } };
const VAI = {
  lap: { dv: 'thue', ten: 'Kế toán', chu: 'KT', nguoi: 'Nguyễn Văn A', viec: 'Tạo lệnh nộp thuế và gửi duyệt.', mau: 'vang', man: 'home', hash: 'nop-thue' },
  duyet: { dv: 'thue', ten: 'Người duyệt', chu: 'ND', nguoi: 'Trần Văn B', viec: 'Kiểm tra lệnh, rồi phê duyệt hoặc từ chối.', mau: 'xanh', man: 'c-home', hash: 'nop-thue-duyet' },
  motk: { dv: 'mtk', ten: 'Mở tài khoản', chu: 'MT', nguoi: 'Nguyễn Văn A', viec: 'Nộp hồ sơ, định danh và ký số hợp đồng.', mau: 'vang', man: 'o-login', hash: 'mo-tai-khoan' }
};
const DS_VAI = {
  lap: DS_LUONG,
  duyet: [['Phê duyệt lệnh', ['duyet']], ['Từ chối lệnh', ['tuchoi']]],
  motk: [['Đăng ký và nộp hồ sơ', ['mtk-ho-so']], ['Định danh trực tuyến', ['mtk-dinh-danh']], ['Ký số hợp đồng', ['mtk-ky-so']]]
};
/* Mạch trình bày Nộp thuế: kế toán đi hết 4 luồng, rồi mới sang người duyệt. h tiêu đề, p lời, di nút chính, phu nút phụ */
const KE_TIEP = {
  thue: { h: 'Hết luồng thuế nội địa', p: 'Lệnh đã tạo và chờ người duyệt.', di: ['ke-truoc-ba-xe', 'Tiếp: Thanh toán lệ phí trước bạ'] },
  'truoc-ba-xe': { h: 'Hết luồng lệ phí trước bạ', p: 'Lệnh đã tạo và chờ người duyệt.', di: ['ke-tim-noi-dia', 'Tiếp: Tìm kiếm mã định danh'] },
  'tim-noi-dia': { h: 'Hết luồng tìm mã định danh', p: 'Lệnh đã tạo và chờ người duyệt.', di: ['ke-chung-tu', 'Tiếp: Tra cứu chứng từ thuế'] },
  'chung-tu': { h: 'Hết phần việc của kế toán', p: 'Các lệnh vừa tạo đang chờ người duyệt.', di: ['ke-duyet', 'Chuyển sang người duyệt'] },
  duyet: { h: 'Đã phê duyệt lệnh', p: 'Các lệnh nộp thuế khác được duyệt theo cùng cách này.', di: ['ke-tuchoi', 'Tiếp: Từ chối lệnh'] },
  tuchoi: { h: 'Hết phần Nộp thuế', p: 'Đã xem đủ phần của kế toán và người duyệt.', di: ['mo-tai-khoan', 'Tiếp: Mở tài khoản'], phu: ['overview', 'Về tổng quan'] }
};
KE_TIEP['truoc-ba-dat'] = KE_TIEP['truoc-ba-xe']; KE_TIEP['tim-xe'] = KE_TIEP['tim-dat'] = KE_TIEP['tim-noi-dia']; KE_TIEP['chung-tu-nhieu'] = KE_TIEP['chung-tu'];

/* Phạm vi xem tự do, theo dịch vụ và tính năng */
const PHAM_VI = Object.entries(DICH_VU_DEMO).map(([dv, d]) => [d.ten, Object.keys(VAI).filter(v => VAI[v].dv === dv).flatMap(v => DS_VAI[v].map(([t, l]) => [t, l[0]]))]);
const TEN_LOAI = { noidia: 'Thuế nội địa', xe: 'Lệ phí trước bạ oto, xe máy', dat: 'Lệ phí trước bạ nhà đất' };

/* Phần mở rộng (checker.js, onboarding.js) đăng ký màn và thao tác vào đây */
const MO_RONG = [];

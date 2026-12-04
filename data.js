// =====================================================================
//  CẤU TRÚC DỮ LIỆU (lồng tối đa 5 cấp thư mục – đổi MAX_DO_SAU trong script.js)
//
//  Một "nút" chỉ có 2 dạng:
//    • Tài liệu :  { ten: "Tên", mota: "Mô tả", file: "duong-dan/file.docx" }
//    • Thư mục  :  { ten: "Tên", con: [ ...các nút khác... ], mo: true }   // mo: true = mở sẵn
//  Thư mục có thể chứa thư mục khác, cứ lồng tiếp "con" là được.
//
//  Mỗi mục (vùng) có:  id (khớp với MENU bên dưới), tieude, con
//  Muốn mục dạng trượt (Swiper) thì thêm  kieu: "slide"  (mỗi thư mục cấp 1 = 1 slide)
//  Mục để  con: []  sẽ tự hiện "Đang cập nhật…", không cần chép chữ UPDATING nữa.
// =====================================================================

// ===== MENU TRÊN THANH ĐIỀU HƯỚNG (id phải trùng id của DU_LIEU) =====
const MENU = [
  { icon: "fa-home", id: "trang-chu", nhan: "Trang chủ" },
  { ten: "About us", id: "vung-banthan" },
  { ten: "Toán học", icon: "fa-calculator", con: [
      { ten: "Đề thi chính thức", id: "toan-de-thi" },
      { ten: "Kế hoạch bài dạy",  id: "toan-ke-hoach" } ] },
  { ten: "Vật lý", icon: "fa-atom", con: [
      { ten: "Đề thi chính thức", id: "ly-de-thi" },
      { ten: "Kế hoạch bài dạy",  id: "ly-ke-hoach" } ] },
  { ten: "Hóa học", icon: "fa-flask", con: [
      { ten: "Đề thi chính thức", id: "hoa-de-thi" },
      { ten: "Kế hoạch bài dạy",  id: "hoa-ke-hoach" } ] },
  { ten: "Sinh học", icon: "fa-dna", con: [
      { ten: "Đề thi chính thức", id: "sinh-de-thi" },
      { ten: "Kế hoạch bài dạy",  id: "sinh-ke-hoach" } ] },
  { ten: "Các loại sổ sách", icon: "fa-paper-plane", con: [
      { ten: "Đảng",        id: "so-sach-dang" },
      { ten: "Mẫu giấy tờ", id: "mau-giay-to" } ] },
  { ten: "Khác", con: [ { ten: "Đang cập nhật…", id: "khac" } ] },
];

// ===== NỘI DUNG =====
const DU_LIEU = [

  { id: "toan-de-thi", tieude: "ĐỀ THI CHÍNH THỨC – TOÁN", con: [
      { ten: "Toán 10", mo: true, con: [
          { ten: "Giữa học kì I", mo: true, con: [
              { ten: "Đề thi giữa học kì I", mota: "Năm học 2026 - 2027", file: "tai-lieu/Toan-hoc/de-thi/Toan-10/gk1-111.docx" },
          ] },
          { ten: "Cuối học kì I", con: [] },
      ] },
      { ten: "Toán 11", con: [] },
      { ten: "Toán 12", con: [] },
  ] },

  { id: "toan-ke-hoach", tieude: "KẾ HOẠCH BÀI DẠY – TOÁN", con: [
      { ten: "Toán 10", mo: true, con: [
          { ten: "Phân phối chương trình Toán 10", mota: "Năm học 2026 - 2027", file: "tai-lieu/Toan-hoc/ke-hoach/Toan-10/PPCT.docx" },
      ] },
  ] },

  { id: "ly-de-thi",    tieude: "ĐỀ THI CHÍNH THỨC – VẬT LÝ",   con: [] },
  { id: "ly-ke-hoach",  tieude: "KẾ HOẠCH BÀI DẠY – VẬT LÝ",    con: [] },
  { id: "hoa-de-thi",   tieude: "ĐỀ THI CHÍNH THỨC – HÓA HỌC",  con: [] },
  { id: "hoa-ke-hoach", tieude: "KẾ HOẠCH BÀI DẠY – HÓA HỌC",   con: [] },
  { id: "sinh-de-thi",  tieude: "ĐỀ THI CHÍNH THỨC – SINH HỌC", con: [] },
  { id: "sinh-ke-hoach",tieude: "KẾ HOẠCH BÀI DẠY – SINH HỌC",  con: [] },
  { id: "khac",         tieude: "KHÁC",                         con: [] },

  { id: "so-sach-dang", tieude: "Sổ sách Đảng", kieu: "slide", con: [
      { ten: "Năm 2026-2027", con: [
          { ten: "Bản kiểm điểm Đảng viên", mota: "Năm 2026", file: "tai-lieu/So-sach/Đảng/ban-kiem-diem-mau.docx" },
          { ten: "Đăng ký theo dõi học tập chính trị", mota: "Năm 2026", file: "tai-lieu/So-sach/Đảng/dang-ky-theo-doi-hoc-tap-chinh-tri.docx" },
          { ten: "Danh sách Đảng viên", mota: "Năm 2026", file: "tai-lieu/So-sach/Đảng/danh-sach-dang-vien.docx" },
          { ten: "Tổng hợp phân loại tư tưởng", mota: "Năm 2026", file: "tai-lieu/So-sach/Đảng/tong_hop_phan_loai_tu_tuong.docx" },
          { ten: "Dự thảo Nghị quyết 2027", mota: "Năm 2026", file: "tai-lieu/So-sach/Đảng/du-thao-nghi-quyet-2027.docx" },
          { ten: "Bản kiểm điểm tập thể Chi bộ", mota: "Năm 2026", file: "tai-lieu/So-sach/Đảng/kiem-diem-tap-the-chi-bo.docx" },
          { ten: "Tự đánh giá Chi bộ", mota: "Năm 2026", file: "tai-lieu/So-sach/Đảng/tu-danh-gia-chi-bo.docx" },
      ] },
      { ten: "Năm 2027-2028", con: [] },
  ] },

  { id: "mau-giay-to", tieude: "MẪU GIẤY TỜ", con: [
      { ten: "Mẫu đánh giá phân loại QNCN", mota: "Năm 2026", file: "tai-lieu/So-sach/Mẫu/danh-gia-phan-loai-qncn.docx" },
      { ten: "Mẫu khai mạc Giao lưu Văn hóa", mota: "Năm 2026", file: "tai-lieu/So-sach/Mẫu/khai-mac-giao-luu-van-hoa.docx" },
      { ten: "Nhãn dán sổ Đảng", mota: "Năm 2026", file: "tai-lieu/So-sach/Mẫu/nhan-dan-so-dang.docx" },
      { ten: "Sổ đầu bài", mota: "Năm 2026", file: "tai-lieu/So-sach/Mẫu/so-dau-bai.docx" },
      { ten: "Sổ tay giáo viên", mota: "Năm 2026", file: "tai-lieu/So-sach/Mẫu/so-tay-giao-vien.docx" },
      { ten: "Tờ khai tham gia đóng BHXH", mota: "Năm 2026", file: "tai-lieu/So-sach/Mẫu/to-khai-bhxh.docx" },
  ] },
];

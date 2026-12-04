// DANH SÁCH TÀI LIỆU
// Thêm tài liệu: chép một dòng { ten, mota, file } rồi sửa nội dung.
const DU_LIEU = [

  // ===== ĐỀ THI GIỮA KÌ II - TOÁN 12 =====
  {
    id: "vung-giua-ki-2",
    tieude: "UPDATING...",
    tailieu: [
    ],
  },

  // ===== ĐỀ THI GIỮA KÌ II - TOÁN 11 =====
  {
    id: "vung-giua-ki-2-toan11",
    tieude: "UPDATING...",
    tailieu: [
    ],
  },

  // ===== ĐỀ THI GIỮA KÌ I - TOÁN 11 =====
  {
    id: "vung-giua-ki-1-toan11",
    tieude: "UPDATING...",
    tailieu: [
    ],
  },

  // ===== ĐỀ THI GIỮA KÌ I - TOÁN 12 =====
  {
    id: "vung-giua-ki-1-toan12",
    tieude: "UPDATING",
    tailieu: [
    ],
  },

  // ===== ĐỀ THI GIỮA KÌ II - TOÁN 10 =====
  {
    id: "vung-de-thi-10",
    tieude: "UPDATING...",
    tailieu: [
    ],
  },

  // ===== ĐỀ CƯƠNG ÔN TẬP - TOÁN 10 =====
  {
    id: "vung-de-cuong-10",
    tieude: "UPDATING...",
    tailieu: [
    ],
  },

  // ===== ĐỀ CƯƠNG ÔN TẬP - TOÁN 11 =====
  {
    id: "vung-de-cuong-11",
    tieude: "UPDATING...",
    tailieu: [
    ],
  },

  // ===== ĐỀ THI CHÍNH THỨC TOÁN =====
  {
    id: "de-thi-chinh-thuc-toan",
    tieude: "ĐỀ THI CHÍNH THỨC",
    tailieu: [
      { ten: "Đề thi giữa học kì I", mota: "Năm học 2026 - 2027", file: "tai-lieu/Toan-hoc/de-thi/Toan-10/gk1-111.docx" },
    ],

  },

  // ===== KẾ HOẠCH BÀI DẠY =====
  {
    id: "ke-hoach-bai-day",
    tieude: "KẾ HOẠCH BÀI DẠY",
    tailieu: [
      { ten: "Phân phối chương trình Toán 10", mota: "Năm học 2026 - 2027", file: "tai-lieu/Toan-hoc/ke-hoach/Toan-10/PPCT.docx" },
    ],
  },

  // ===== ĐỀ THI GIỮA KÌ II TOÁN 9 =====
  {
    id: "vung-gk2-9",
    tieude: "UPDATING...",
    tailieu: [
    ],
  },

  // ===== ĐỀ THI THPT QUỐC GIA CHÍNH THỨC =====
  {
    id: "vung-chinhthuc",
    tieude: "UPDATING...",
    tailieu: [
    ],
  },

  // ===== SỔ SÁCH ĐẢNG =====
  {
    id: "so-sach-dang",
    tieude: "Sổ sách Đảng",
    nhom: [
      {
        ten: "Năm 2026-2027",
        tailieu: [
          { ten: "Bản kiểm điểm Đảng viên", mota: "Năm 2026", file: "tai-lieu/So-sach/Đảng/ban-kiem-diem-mau.docx" },
          { ten: "Đăng ký theo dõi học tập chính trị", mota: "Năm 2026", file: "tai-lieu/So-sach/Đảng/dang-ky-theo-doi-hoc-tap-chinh-tri.docx" },
          { ten: "Danh sách Đảng viên", mota: "Năm 2026", file: "tai-lieu/So-sach/Đảng/danh-sach-dang-vien.docx" },
          { ten: "Tổng hợp phân loại tư tưởng", mota: "Năm 2026", file: "tai-lieu/So-sach/Đảng/tong_hop_phan_loai_tu_tuong.docx" },
          { ten: "Dự thảo Nghị quyết 2027", mota: "Năm 2026", file: "tai-lieu/So-sach/Đảng/du-thao-nghi-quyet-2027.docx" },
          { ten: "Bản kiểm điểm tập thể Chi bộ", mota: "Năm 2026", file: "tai-lieu/So-sach/Đảng/kiem-diem-tap-the-chi-bo.docx" },          
          { ten: "Tự đánh giá Chi bộ", mota: "Năm 2026", file: "tai-lieu/So-sach/Đảng/tu-danh-gia-chi-bo.docx" },
        ],
      },
      {
        ten: "Năm 2027-2028",
        tailieu: [
        ],
      },
    ],
  },

  // ===== MẪU GIẤY TỜ =====
  {
    id: "mau-giay-to",
    tieude: "MẪU GIẤY TỜ",
    tailieu: [
      { ten: "Mẫu đánh giá phân loại QNCN", mota: "Năm 2026", file: "tai-lieu/So-sach/Mẫu/danh-gia-phan-loai-qncn.docx" },
      { ten: "Mẫu khai mạc Giao lưu Văn hóa", mota: "Năm 2026", file: "tai-lieu/So-sach/Mẫu/khai-mac-giao-luu-van-hoa.docx" },
      { ten: "Nhãn dán sổ Đảng", mota: "Năm 2026", file: "tai-lieu/So-sach/Mẫu/nhan-dan-so-dang.docx" },
      { ten: "Sổ đầu bài", mota: "Năm 2026", file: "tai-lieu/So-sach/Mẫu/so-dau-bai.docx" },
      { ten: "Sổ tay giáo viên", mota: "Năm 2026", file: "tai-lieu/So-sach/Mẫu/so-tay-giao-vien.docx" },
      { ten: "Tờ khai tham gia đóng BHXH", mota: "Năm 2026", file: "tai-lieu/So-sach/Mẫu/to-khai-bhxh.docx" },
    ],
  },

  // ===== TÀI LIỆU TOÁN 11 =====
  {
    id: "vung-tai-lieu-11",
    tieude: "UPDATING...",
    tailieu: [
    ],
  },

  // ===== TÀI LIỆU ÔN THI THPT QUỐC GIA =====
  {
    id: "vung-tai-lieu-12",
    tieude: "UPDATING...",
    tailieu: [
    ],
  },
];

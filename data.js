// DANH SÁCH TÀI LIỆU
// Thêm tài liệu: chép một dòng { ten, mota, file } rồi sửa nội dung.
const DU_LIEU = [

  // ===== ĐỀ THI GIỮA KÌ II - TOÁN 12 =====
  {
    id: "vung-giua-ki-2",
    tieude: "ĐỀ THI GIỮA KÌ II - TOÁN 12",
    tailieu: [
      { ten: "Đề thi giữa kì II THPT Lê Viết Thuật", mota: "Năm học 2025 - 2026", file: "gk12-v3-2026-chinhthuc.pdf" },
      { ten: "Đề thi giữa kì II THPT Huỳnh Thúc Kháng", mota: "Năm học 2025 - 2026", file: "gk12-v1-2026-chinhthuc.pdf" },
      { ten: "Đề thi giữa kì II THPT Hà Huy Tập", mota: "Năm học 2025 - 2026", file: "gk12-v2-chinhthuc.pdf" },
      { ten: "Đề ôn tập giữa kì II", mota: "Đề ôn tập", file: "gk12-v1-2026.pdf" },
    ],
  },

  // ===== ĐỀ THI GIỮA KÌ II - TOÁN 11 =====
  {
    id: "vung-giua-ki-2-toan11",
    tieude: "ĐỀ THI GIỮA KÌ II - TOÁN 11",
    tailieu: [
      { ten: "Đề thi giữa kì II THPT Lê Viết Thuật", mota: "Năm học 2025 - 2026", file: "gk11-v3-chinhthuc.pdf" },
      { ten: "Đề thi giữa kì II THPT Hà Huy Tập", mota: "Năm học 2025 - 2026", file: "gk11-v2-chinhthuc.pdf" },
      { ten: "Đề thi giữa kì II THPT Huỳnh Thúc Kháng", mota: "Năm học 2025 - 2026", file: "gk11-v1-chinhthuc.pdf" },
    ],
  },

  // ===== ĐỀ THI GIỮA KÌ I - TOÁN 11 =====
  {
    id: "vung-giua-ki-1-toan11",
    tieude: "ĐỀ THI GIỮA KÌ I - TOÁN 11",
    tailieu: [
      { ten: "Đề thi giữa kì I THPT Huỳnh Thúc Kháng", mota: "Năm học 2025 - 2026", file: "gk1-11-v1-2026.pdf" },
    ],
  },

  // ===== ĐỀ THI GIỮA KÌ I - TOÁN 12 =====
  {
    id: "vung-giua-ki-1-toan12",
    tieude: "ĐỀ THI GIỮA KÌ I - TOÁN 12",
    tailieu: [
      { ten: "Đề thi giữa kì I THPT Huỳnh Thúc Kháng", mota: "Năm học 2025 - 2026", file: "gk1-12-v1-2026.pdf" },
    ],
  },

  // ===== ĐỀ THI GIỮA KÌ II - TOÁN 10 =====
  {
    id: "vung-de-thi-10",
    tieude: "ĐỀ THI GIỮA KÌ II - TOÁN 10",
    tailieu: [
      { ten: "Đề thi giữa kì II THPT Chuyên Đại học Vinh", mota: "Đề ôn tập", file: "gk10-bo-chinhthuc.pdf" },
      { ten: "Đề thi giữa kì II THPT Huỳnh Thúc Kháng", mota: "Đề ôn tập", file: "gk10-v1-chinhthuc.pdf" },
    ],
  },

  // ===== ĐỀ CƯƠNG ÔN TẬP - TOÁN 10 =====
  {
    id: "vung-de-cuong-10",
    tieude: "ĐỀ CƯƠNG ÔN TẬP - TOÁN 10",
    tailieu: [
      { ten: "Đề ôn tập giữa kì II số 1", mota: "theo ma trận THPT Lê Viết Thuật", file: "test10gk2-v3.pdf" },
      { ten: "Đề ôn tập giữa kì II số 2", mota: "theo ma trận THPT Lê Viết Thuật", file: "test10gk2-v3-2.pdf" },
      { ten: "Đề ôn tập giữa kì II số 3", mota: "theo ma trận THPT Huỳnh Thúc Kháng", file: "test10gk2-v1.pdf" },
    ],
  },

  // ===== ĐỀ CƯƠNG ÔN TẬP - TOÁN 11 =====
  {
    id: "vung-de-cuong-11",
    tieude: "ĐỀ CƯƠNG ÔN TẬP - TOÁN 11",
    tailieu: [
      { ten: "Đề ôn tập giữa kì II số 1", mota: "Đề ôn tập", file: "test11gk2.pdf" },
      { ten: "Đề ôn tập giữa kì II số 2", mota: "Đề ôn tập", file: "test11gk2-v2.pdf" },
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
    tieude: "ĐỀ THI GIỮA KÌ II TOÁN 9",
    tailieu: [
      { ten: "Đề thi giữa kì II trường THCS Hưng Lộc", mota: "Năm học 2025 - 2026", file: "gk9-hungloc.pdf" },
      { ten: "Đề ôn tập thi giữa kì II", mota: "Năm học 2025 - 2026", file: "gk9-ontap.pdf" },
    ],
  },

  // ===== ĐỀ THI THPT QUỐC GIA CHÍNH THỨC =====
  {
    id: "vung-chinhthuc",
    tieude: "ĐỀ THI THPT QUỐC GIA CHÍNH THỨC",
    tailieu: [
      { ten: "Đề thi tốt nghiệp THPT Quốc gia năm 2025", mota: "Năm học 2025 - 2026", file: "de-chinhthuc-2025.pdf" },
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
    tieude: "TÀI LIỆU TOÁN 11",
    tailieu: [
      { ten: "CÔNG THỨC CỘNG XÁC SUẤT", mota: "Năm học 2025 - 2026", file: "cong-xac-suat-11.pdf" },
      { ten: "BIẾN CỐ HỢP - BIẾN CỐ GIAO - BIẾN CỐ ĐỘC LẬP", mota: "Năm học 2025 - 2026", file: "bien-co-doc-lap-11.pdf" },
      { ten: "GÓC NHỊ DIỆN", mota: "Năm học 2025 - 2026", file: "goc-nhi-dien.pdf" },
      { ten: "ĐƯỜNG THẲNG VUÔNG GÓC VỚI MẶT PHẲNG", mota: "Năm học 2025 - 2026", file: "dt-vg-mp.pdf" },
      { ten: "HAI ĐƯỜNG THẲNG VUÔNG GÓC", mota: "Năm học 2025 - 2026", file: "hai-dt-vg.pdf" },
    ],
  },

  // ===== TÀI LIỆU ÔN THI THPT QUỐC GIA =====
  {
    id: "vung-tai-lieu-12",
    tieude: "TÀI LIỆU ÔN THI THPT QUỐC GIA",
    tailieu: [
      { ten: "Tổng hợp 8 chuyên đề trọng tâm ôn thi THPT Quốc gia", mota: "Năm học 2025 - 2026", file: "tonghop12.pdf" },
      { ten: "Ôn tập chủ đề xác suất cổ điển", mota: "Năm học 2025 - 2026", file: "xacsuat.pdf" },
      { ten: "Tổng hợp công thức hình học 12", mota: "Năm học 2025 - 2026", file: "full-hinh-12.pdf" },
      { ten: "Ứng dụng hình học giải tích trong không gian", mota: "Năm học 2025-2026", file: "giai-tich-hinh-hoc.pdf" },
      { ten: "Ứng dụng tích phân nâng cao", mota: "Năm học 2025-2026", file: "ung-dung-tich-phan.pdf" },
      { ten: "Phương trình mặt phẳng - nhận biết", mota: "Năm học 2025-2026", file: "ptmp-nb.pdf" },
      { ten: "Phương trình mặt phẳng - thông hiểu - vận dụng thấp", mota: "Năm học 2025-2026", file: "ptmp-th.pdf" },
      { ten: "Phương trình mặt phẳng - vận dụng cao", mota: "Năm học 2025-2026", file: "ptmp-vd.pdf" },
      { ten: "Ứng dụng tích phân tính diện tích - thể tích", mota: "Năm học 2025-2026", file: "ung-dung-tich-phan-dttt.pdf" },
    ],
  },
];

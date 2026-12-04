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

  // ===== ĐỀ CƯƠNG ÔN TẬP TOÁN 9 =====
  {
    id: "vung-de-cuong-9-gk2",
    tieude: "ĐỀ CƯƠNG ÔN TẬP TOÁN 9",
    tailieu: [
      { ten: "Đề cương ôn tập toán 9 - giữa kì II", mota: "Năm học 2025 - 2026", file: "decuong9.pdf" },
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

  // ===== ĐỀ THI THỬ THPT QUỐC GIA =====
  {
    id: "vung-thi-thu-2025",
    tieude: "ĐỀ THI THỬ THPT QUỐC GIA",
    nhom: [
      {
        ten: "Năm học 2025-2026",
        tailieu: [
          { ten: "Đề thi thử cụm liên trường THPT Hà Tĩnh", mota: "Năm học 2025-2026", file: "thi-thu-ha-tinh.pdf" },
          { ten: "Đề thi thử trường THPT Cửa Lò", mota: "Năm học 2025-2026", file: "thi-thu-cua-lo.pdf" },
          { ten: "Đề thi thử cụm trường Phan Bội Châu - Chuyên Hà Tĩnh lần 2", mota: "Năm học 2025 - 2026", file: "thi-thu-phan-2.pdf" },
          { ten: "Đề thi thử liên trường Nghệ An lần 2", mota: "Năm học 2025-2026", file: "thi-thu-nghe-an-2.pdf" },
          { ten: "Đề thi thử liên trường Nghệ An lần 1", mota: "Năm học 2025-2026", file: "thi-thu-nghe-an-1.pdf" },
          { ten: "Đề thi thử cụm trường Phan Bội Châu - Chuyên Hà Tĩnh lần 1", mota: "Năm học 2025-2026", file: "thi-thu-phan-1.pdf" },
          { ten: "Đề thi thử chuyên Đại học Vinh", mota: "Năm học 2025-2026", file: "thithubo.pdf" },
        ],
      },
      {
        ten: "Năm học 2024-2025",
        tailieu: [
          { ten: "Đề thi thử liên trường Nghệ An lần 3", mota: "Năm học 2024-2025", file: "thi-thu-nghe-an-3-2025.pdf" },
          { ten: "Đề thi thử liên trường Nghệ An lần 2", mota: "Năm học 2024-2025", file: "thi-thu-nghe-an-2-2025.pdf" },
        ],
      },
    ],
  },

  // ===== TÀI LIỆU TOÁN 10 =====
  {
    id: "vung-tai-lieu-10",
    tieude: "TÀI LIỆU TOÁN 10",
    tailieu: [
      { ten: "BA ĐƯỜNG CÔNIC SỐ 2", mota: "Năm học 2025 - 2026", file: "ba-duong-conic-2.pdf" },
      { ten: "BA ĐƯỜNG CÔNIC SỐ 1", mota: "Năm học 2025 - 2026", file: "ba-duong-conic.pdf" },
      { ten: "PHƯƠNG TRÌNH ĐƯỜNG TRÒN", mota: "Năm học 2025 - 2026", file: "pt-dt-10.pdf" },
      { ten: "QUY TẮC ĐẾM", mota: "Năm học 2025 - 2026", file: "quy-tac-dem-10.pdf" },
      { ten: "HOÁN VỊ - TỔ HỢP - CHỈNH HỢP", mota: "Năm học 2025 - 2026", file: "hoan-vi-to-hop-10.pdf" },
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

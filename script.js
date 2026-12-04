// ===== 1. Tạo giao diện từ dữ liệu trong data.js =====
function taoThe(tl) {

    // Lấy phần mở rộng của file
    const duoiFile = tl.file.split('.').pop().toLowerCase();

    // Khởi tạo thông tin định dạng
    let icon = "fa-file";
    let loaiFile = "other";
    let linkXem = tl.file;

    // Nhận diện định dạng file
    switch (duoiFile) {

        case "pdf":
            icon = "fa-file-pdf";
            loaiFile = "pdf";
            break;

        case "doc":
        case "docx":
            icon = "fa-file-word";
            loaiFile = "word";

            // Sử dụng Microsoft Office Online để xem Word
            linkXem = `https://view.officeapps.live.com/op/view.aspx?src=${encodeURIComponent(
                new URL(tl.file, window.location.href).href
            )}`;
            break;

        case "xls":
        case "xlsx":
            icon = "fa-file-excel";
            loaiFile = "excel";
            break;

        case "ppt":
        case "pptx":
            icon = "fa-file-powerpoint";
            loaiFile = "powerpoint";
            break;

        default:
            icon = "fa-file-lines";
            loaiFile = "other";
    }

    // Tạo giao diện thẻ tài liệu
    return `
        <div class="exam-card">

            <div class="exam-icon ${loaiFile}">
                <i class="fa-solid ${icon}"></i>
            </div>

            <div class="exam-info">

                <strong>${tl.ten}</strong>
                <p>${tl.mota}</p>

                <div class="exam-actions">

                    <a href="${linkXem}"
                       target="_blank"
                       rel="noopener noreferrer"
                       class="view-btn">

                        <i class="fa-solid fa-eye"></i>
                        XEM TÀI LIỆU
                    </a>

                    <a href="${tl.file}"
                       download
                       class="download-btn">

                        <i class="fa-solid fa-download"></i>
                        TẢI VỀ
                    </a>

                </div>

            </div>

        </div>
    `;
}

function taoLuoi(danhSach) {
    return `<div class="exam-grid">${danhSach.map(taoThe).join('')}</div>`;
}

function taoVung(vung) {
    let noiDung;
    if (vung.nhom) {   // mục có nhiều năm học -> dạng trượt (Swiper)
        const slides = vung.nhom
            .map(n => `<div class="swiper-slide"><h2>${n.ten}</h2>${taoLuoi(n.tailieu)}</div>`)
            .join('');
        noiDung = `
            <div class="swiper mySwiper">
                <div class="swiper-wrapper">${slides}</div>
                <div class="swiper-button-prev"></div>
                <div class="swiper-button-next"></div>
                <div class="swiper-pagination"></div>
            </div>`;
    } else {
        noiDung = taoLuoi(vung.tailieu);
    }
    return `
        <div id="${vung.id}" class="page-content" style="display:none;">
            <h3 class="box-title">${vung.tieude}</h3>
            ${noiDung}
        </div>`;
}

document.getElementById('danh-sach-tai-lieu').innerHTML = DU_LIEU.map(taoVung).join('');

// ===== 2. Chuyển mục khi bấm menu =====
const cacVung = document.querySelectorAll('.page-content');

document.querySelectorAll('.nav-links a').forEach(nut => {
    nut.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (!href.startsWith('#')) return;
        e.preventDefault();
        if (href === '#') return;   // mục "UPDATING..."
        const mucTieu = document.querySelector(href);
        if (!mucTieu) return;
        cacVung.forEach(v => v.style.display = 'none');
        mucTieu.style.display = 'block';
    });
});

// ===== 3. Slide đề thi thử =====
if (window.Swiper) {
    new Swiper('.mySwiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        observer: true,          // tính lại kích thước khi mục đang ẩn được hiện ra
        observeParents: true,
        navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
        pagination: { el: '.swiper-pagination', clickable: true },
    });
}

// ===== 4. Tìm kiếm =====
function searchExam() {
    const tuKhoa = document.getElementById('searchInput').value.trim().toLowerCase();
    const hero = document.querySelector('.welcome-hero');
    const cards = document.querySelectorAll('.exam-card');

    if (tuKhoa === '') {
        cards.forEach(c => c.style.display = '');
        cacVung.forEach(v => v.style.display = 'none');
        document.getElementById('trang-chu').style.display = 'block';
        hero.style.display = '';
        return;
    }

    cacVung.forEach(v => {
        let coKetQua = false;
        v.querySelectorAll('.exam-card').forEach(card => {
            const khop = card.textContent.toLowerCase().includes(tuKhoa);
            card.style.display = khop ? '' : 'none';
            if (khop) coKetQua = true;
        });
        v.style.display = coKetQua ? 'block' : 'none';
    });
}

document.getElementById('searchInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') searchExam();
});

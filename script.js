// ===== 1. Tạo giao diện từ dữ liệu trong data.js =====
function taoThe(tl) {
    return `
        <div class="exam-card">
            <div class="exam-icon"><i class="fa fa-file-pdf"></i></div>
            <div class="exam-info">
                <strong>${tl.ten}</strong>
                <p>${tl.mota}</p>
                <a href="${tl.file}" target="_blank" class="view-btn">XEM ĐỀ THI</a>
            </div>
        </div>`;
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

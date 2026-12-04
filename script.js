// ===== 0. Cấu hình & hàm tiện ích =====
const MAX_DO_SAU = 5;   // số cấp thư mục tối đa

// Bỏ dấu tiếng Việt để tìm "de thi" vẫn ra "Đề thi"
const boDau = s => String(s).toLowerCase().normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');

const demTaiLieu = n => n.file ? 1 : (n.con || []).reduce((t, c) => t + demTaiLieu(c), 0);

// ===== 1. Tạo giao diện từ dữ liệu =====
function taoThe(tl) {
    const duoi = tl.file.split('.').pop().toLowerCase();
    let icon = "fa-file-lines", loai = "other", linkXem = encodeURI(tl.file);

    switch (duoi) {
        case "pdf": icon = "fa-file-pdf"; loai = "pdf"; break;
        case "doc":
        case "docx":
            icon = "fa-file-word"; loai = "word";
            // Office Online chỉ xem được khi website đã đưa lên mạng (không chạy với localhost)
            linkXem = "https://view.officeapps.live.com/op/view.aspx?src=" +
                encodeURIComponent(new URL(tl.file, window.location.href).href);
            break;
        case "xls":
        case "xlsx": icon = "fa-file-excel"; loai = "excel"; break;
        case "ppt":
        case "pptx": icon = "fa-file-powerpoint"; loai = "powerpoint"; break;
    }

    return `
        <div class="exam-card">
            <div class="exam-icon ${loai}"><i class="fa-solid ${icon}"></i></div>
            <div class="exam-info">
                <strong>${tl.ten}</strong>
                <p>${tl.mota || ''}</p>
                <div class="exam-actions">
                    <a href="${linkXem}" target="_blank" rel="noopener noreferrer" class="view-btn">
                        <i class="fa-solid fa-eye"></i> Xem
                    </a>
                    <a href="${encodeURI(tl.file)}" download class="download-btn">
                        <i class="fa-solid fa-download"></i> Tải về
                    </a>
                </div>
            </div>
        </div>`;
}

// Một danh sách nút (thư mục + tài liệu) ở cấp doSau
function taoDanhSach(ds, doSau) {
    if (!ds || ds.length === 0) return `<p class="empty"><i class="fa-regular fa-clock"></i> Đang cập nhật…</p>`;
    const thuMuc = ds.filter(n => n.con).map(n => taoThuMuc(n, doSau)).join('');
    const tl = ds.filter(n => n.file);
    const luoi = tl.length ? `<div class="exam-grid">${tl.map(taoThe).join('')}</div>` : '';
    return thuMuc + luoi;
}

function taoThuMuc(n, doSau) {
    if (doSau > MAX_DO_SAU) {
        console.warn(`Thư mục "${n.ten}" vượt quá ${MAX_DO_SAU} cấp nên không được hiển thị.`);
        return '';
    }
    const mo = n.mo ? ' open' : '';
    return `
        <section class="folder level-${doSau}${mo}">
            <button type="button" class="folder-head" aria-expanded="${!!n.mo}">
                <i class="fa-solid fa-chevron-right chev"></i>
                <i class="fa-solid fa-folder icon-folder"></i>
                <span class="folder-name">${n.ten}</span>
                <span class="count" title="Số tài liệu">${demTaiLieu(n)}</span>
            </button>
            <div class="folder-body"><div class="folder-inner">${taoDanhSach(n.con, doSau + 1)}</div></div>
        </section>`;
}

function taoVung(v) {
    let noiDung;
    if (v.kieu === 'slide') {
        const slides = v.con.filter(n => n.con)
            .map(n => `<div class="swiper-slide"><h2>${n.ten}</h2>${taoDanhSach(n.con, 1)}</div>`).join('');
        noiDung = `
            <div class="swiper mySwiper">
                <div class="swiper-wrapper">${slides}</div>
                <div class="swiper-button-prev"></div>
                <div class="swiper-button-next"></div>
                <div class="swiper-pagination"></div>
            </div>`;
    } else {
        noiDung = taoDanhSach(v.con, 1);
    }
    return `<div id="${v.id}" class="page-content" hidden>
                <h3 class="box-title">${v.tieude}</h3>${noiDung}
            </div>`;
}

function taoMenu() {
    const icon = i => i ? `<i class="fa-solid ${i}"></i>` : '';
    document.getElementById('nav-links').innerHTML = MENU.map(m => m.con
        ? `<li class="dropdown">
               <a href="javascript:void(0)" aria-haspopup="true">${m.ten} ${icon(m.icon)}</a>
               <ul class="dropdown-content">${m.con.map(c => `<li><a href="#${c.id}">${c.ten}</a></li>`).join('')}</ul>
           </li>`
        : `<li><a href="#${m.id}" ${m.nhan ? `aria-label="${m.nhan}"` : ''}>${m.ten || ''}${icon(m.icon)}</a></li>`
    ).join('');
}

taoMenu();
document.getElementById('danh-sach-tai-lieu').innerHTML = DU_LIEU.map(taoVung).join('');

const cacVung = document.querySelectorAll('.page-content');

// ===== 2. Chuyển mục (theo địa chỉ #id → link chia sẻ được, nút Back hoạt động) =====
function hienVung(id) {
    let muc = document.getElementById(id);
    if (!muc || !muc.classList.contains('page-content')) { id = 'trang-chu'; muc = document.getElementById(id); }
    cacVung.forEach(v => v.hidden = (v !== muc));
    document.getElementById('khong-ket-qua').hidden = true;

    document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
    document.querySelectorAll(`.nav-links a[href="#${id}"]`).forEach(a => {
        a.classList.add('active');
        const cha = a.closest('.dropdown');
        if (cha) cha.querySelector(':scope > a').classList.add('active');
    });
}

window.addEventListener('hashchange', () => hienVung(location.hash.slice(1) || 'trang-chu'));
hienVung(location.hash.slice(1) || 'trang-chu');

// Menu: mở/đóng dropdown bằng chạm (điện thoại) + nút ☰
const navLinks = document.getElementById('nav-links');
document.getElementById('navToggle').addEventListener('click', e => {
    const mo = navLinks.classList.toggle('open');
    e.currentTarget.setAttribute('aria-expanded', mo);
});
navLinks.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a) return;
    const dd = a.closest('.dropdown');
    if (a.getAttribute('href') === 'javascript:void(0)') {
        const dangMo = dd.classList.contains('open');
        navLinks.querySelectorAll('.dropdown.open').forEach(d => d.classList.remove('open'));
        if (!dangMo) dd.classList.add('open');
        return;
    }
    navLinks.querySelectorAll('.dropdown.open').forEach(d => d.classList.remove('open'));
    navLinks.classList.remove('open');
});
document.addEventListener('click', e => {
    if (!e.target.closest('.navbar'))
        navLinks.querySelectorAll('.dropdown.open').forEach(d => d.classList.remove('open'));
});

// ===== 3. Đóng/mở thư mục =====
document.getElementById('danh-sach-tai-lieu').addEventListener('click', e => {
    const dau = e.target.closest('.folder-head');
    if (!dau) return;
    dau.setAttribute('aria-expanded', dau.parentElement.classList.toggle('open'));
});

// ===== 4. Slide (mỗi mục dạng slide có Swiper riêng) =====
if (window.Swiper) {
    document.querySelectorAll('.mySwiper').forEach(el => new Swiper(el, {
        slidesPerView: 1,
        spaceBetween: 30,
        observer: true,
        observeParents: true,
        navigation: { nextEl: el.querySelector('.swiper-button-next'), prevEl: el.querySelector('.swiper-button-prev') },
        pagination: { el: el.querySelector('.swiper-pagination'), clickable: true },
    }));
}

// ===== 5. Tìm kiếm (không phân biệt dấu, tự mở thư mục chứa kết quả) =====
function searchExam() {
    const tuKhoa = boDau(document.getElementById('searchInput').value.trim());
    const cards = document.querySelectorAll('.exam-card');
    const folders = document.querySelectorAll('.folder');

    if (tuKhoa === '') {
        cards.forEach(c => c.hidden = false);
        folders.forEach(f => f.hidden = false);
        hienVung(location.hash.slice(1) || 'trang-chu');
        return;
    }

    cards.forEach(c => c.hidden = !boDau(c.textContent).includes(tuKhoa));
    folders.forEach(f => {
        const coKetQua = !!f.querySelector('.exam-card:not([hidden])');
        f.hidden = !coKetQua;
        if (coKetQua) { f.classList.add('open'); f.querySelector(':scope > .folder-head').setAttribute('aria-expanded', 'true'); }
    });

    let tong = 0;
    cacVung.forEach(v => {
        const co = !!v.querySelector('.exam-card:not([hidden])');
        v.hidden = !co;
        if (co) tong++;
    });
    document.getElementById('khong-ket-qua').hidden = tong > 0;
}

const oTim = document.getElementById('searchInput');
oTim.addEventListener('input', searchExam);
oTim.addEventListener('keydown', e => { if (e.key === 'Enter') searchExam(); });

// 1. تشغيل شاشة الدخلة الهندسية (Preloader)
window.addEventListener('load', () => {
    const progressBar = document.getElementById('progressBar');
    const preloader = document.getElementById('preloader');
    
    if (progressBar) progressBar.style.width = '100%';
    
    setTimeout(() => {
        if (preloader) preloader.classList.add('hidden');
    }, 1100);
});

// 2. بيانات معرض الصور والفيديوهات
const galleryData = {
    sports: {
        title: "اليوم الرياضي السنوي لكلية الهندسة",
        images: [
            "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=800&q=80"
        ]
    },
    biomedical: {
        title: "معرض ابتكارات الهندسة الطبية",
        images: [
            "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80"
        ]
    },
    computers: {
        title: "ملتقى هندسة الحاسبات والذكاء الاصطناعي",
        images: [
            "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80"
        ]
    }
};

// فلترة الميديا
function filterMedia(category, clickedBtn) {
    const cards = document.querySelectorAll('.event-card');
    const btns = document.querySelectorAll('.filter-btn');
    
    btns.forEach(btn => btn.classList.remove('active'));
    if (clickedBtn) clickedBtn.classList.add('active');

    cards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// فتح ألبوم الصور
function openGallery(eventType) {
    const modal = document.getElementById('galleryModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    const data = galleryData[eventType];
    if (!data) return;

    modalTitle.textContent = data.title;
    modalBody.innerHTML = '<div class="modal-gallery-grid" id="modalImages"></div>';
    const grid = document.getElementById('modalImages');

    data.images.forEach(imgUrl => {
        const img = document.createElement('img');
        img.src = imgUrl;
        img.alt = data.title;
        img.onclick = () => openLightbox(imgUrl);
        grid.appendChild(img);
    });

    modal.style.display = 'block';
}

// فتح مشغل الفيديو
function openVideoModal(title, embedUrl) {
    const modal = document.getElementById('galleryModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');

    modalTitle.textContent = title;
    modalBody.innerHTML = `
        <div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;border-radius:8px;">
            <iframe src="${embedUrl}" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allowfullscreen></iframe>
        </div>
    `;
    modal.style.display = 'block';
}

function closeGallery() {
    document.getElementById('galleryModal').style.display = 'none';
    document.getElementById('modalBody').innerHTML = '';
}

// Lightbox لتكبير الصور
function openLightbox(src) {
    const lb = document.getElementById('lightboxModal');
    document.getElementById('lightboxImg').src = src;
    lb.style.display = 'flex';
}

function closeLightbox() {
    document.getElementById('lightboxModal').style.display = 'none';
}

// 3. بيانات خريطة كلية الهندسة التفاعلية
const campusFloors = {
    ground: [
        { name: "مدرج حورس الرئيسي (H1)", icon: "fa-chalkboard-user", floor: "الدور الأرضي - الجناح الأيمن", desc: "أكبر مدرج بالكلية، مخصص لمحاضرات الفرقة الإعدادية والمؤتمرات الكبرى.", entrance: "البوابة الرئيسية يميناً" },
        { name: "مكتب شؤون الطلاب", icon: "fa-id-card", floor: "الدور الأرضي - المدخل", desc: "استخراج الكارنيهات، إثبات القيد، وتسجيل المواد الدراسية.", entrance: "مباشرة أمام المدخل الرئيسي" },
        { name: "معامل الفيزياء والورش الهندسية", icon: "fa-screwdriver-wrench", floor: "الدور الأرضي - الجناح الخلفي", desc: "معامل التجارب الفيزيائية وورش الخراطة واللحام والنجارة لطلاب إعدادي.", entrance: "الممر الخلفي للمبنى" },
        { name: "مقر اتحاد طلاب كلية الهندسة", icon: "fa-users", floor: "الدور الأرضي - بجوار رعاية الشباب", desc: "المقر الرسمي لمجلس الاتحاد لاستقبال الطلاب وحل مشكلاتهم وتنظيم الأنشطة.", entrance: "الجناح الأيسر بجوار الكافتيريا" }
    ],
    first: [
        { name: "مكتب عميد الكلية والوكلاء", icon: "fa-building-columns", floor: "الدور الأول - الجناح الإداري", desc: "مكتب أ.د. عميد كلية الهندسة ووكلاء الكلية لشؤون التعليم والطلاب.", entrance: "السلم الرئيسي - الدور الأول" },
        { name: "معامل الحاسب الآلي والبرمجة", icon: "fa-desktop", floor: "الدور الأول - الجناح الأيمن", desc: "معامل مجهزة بأحدث الأجهزة لتدريبات البرمجة، المحاكاة، والـ GIS.", entrance: "الممر الأيمن - قاعات 101 إلى 105" },
        { name: "قاعات الرسم الهندسي", icon: "fa-compass-drafting", floor: "الدور الأول - الجناح الأيسر", desc: "صالات مجهزة بطاولات الرسم الهندسي والمعماري.", entrance: "الممر الأيسر - صالة A و B" },
        { name: "مكاتب أعضاء هيئة التدريس (مدني)", icon: "fa-user-tie", floor: "الدور الأول - ممر E100", desc: "مكاتب دكاترة ومعيدي قسم الهندسة المدنية للساعات المكتبية.", entrance: "الجناح الأوسط" }
    ],
    second: [
        { name: "معامل الاتصالات والإلكترونيات", icon: "fa-tower-broadcast", floor: "الدور الثاني - الجناح الأيمن", desc: "معامل الدوائر المنطقية، الموجات، وأنظمة الاتصالات اللاسلكية.", entrance: "قاعات 201 إلى 206" },
        { name: "معامل الهندسة الطبية الحيوية", icon: "fa-microscope", floor: "الدور الثاني - الجناح الأيسر", desc: "معامل القياسات الحيوية وأجهزة المحاكاة الطبية.", entrance: "قاعات 208 إلى 212" },
        { name: "مدرجات المحاضرات (L2 - L3)", icon: "fa-person-chalkboard", floor: "الدور الثاني - المنتصف", desc: "مدرجات مجهزة بشاشات عرض ذكية للمحاضرات التخصصية.", entrance: "أمام المصعد الرئيسي" },
        { name: "مكتبة الكلية وقاعة الاطلاع", icon: "fa-book-open", floor: "الدور الثاني - الواجهة", desc: "تضم المراجع الهندسية والأبحاث العلمية وأماكن هادئة للمذاكرة.", entrance: "الواجهة الأمامية للدور الثاني" }
    ],
    third: [
        { name: "مراسم قسم العمارة", icon: "fa-city", floor: "الدور الثالث - بالكامل", desc: "استوديوهات التصميم المعماري ومشاريع التخرج.", entrance: "السلم الشرقي - الدور الثالث" },
        { name: "معامل الميكاترونكس والروبوتكس", icon: "fa-robot", floor: "الدور الثالث - الجناح الأيمن", desc: "معامل التحكم الآلي، الـ PLC، والأنظمة الذكية.", entrance: "قاعات 301 إلى 304" },
        { name: "قاعة المناقشات والندوات", icon: "fa-microphone-lines", floor: "الدور الثالث - الجناح الإداري", desc: "قاعة مجهزة لمناقشة مشاريع التخرج والندوات العلمية.", entrance: "بجوار السلم الرئيسي" },
        { name: "وحدة ضمان الجودة والاعتماد", icon: "fa-award", floor: "الدور الثالث - ممر 310", desc: "إدارة الجودة والتطوير الأكاديمي بالكلية.", entrance: "الممر الأوسط" }
    ]
};

function showFloor(floorKey, clickedBtn) {
    const container = document.getElementById('blueprintContainer');
    const btns = document.querySelectorAll('.floor-btn');
    
    btns.forEach(b => b.classList.remove('active'));
    if (clickedBtn) clickedBtn.classList.add('active');

    container.innerHTML = '';
    const rooms = campusFloors[floorKey];

    rooms.forEach((room, index) => {
        const div = document.createElement('div');
        div.className = 'room-node' + (index === 0 ? ' selected' : '');
        div.innerHTML = `
            <i class="fa-solid ${room.icon}"></i>
            <strong>${room.name}</strong>
            <span>${room.floor}</span>
        `;
        div.onclick = () => {
            document.querySelectorAll('.room-node').forEach(n => n.classList.remove('selected'));
            div.classList.add('selected');
            updateLocationCard(room);
        };
        container.appendChild(div);
        if (index === 0) updateLocationCard(room);
    });
}

function updateLocationCard(room) {
    document.getElementById('locName').textContent = room.name;
    document.getElementById('locFloor').textContent = room.floor;
    document.getElementById('locDesc').textContent = room.desc;
    document.getElementById('locMeta').innerHTML = `<div><i class="fa-solid fa-door-open"></i> <span>أقرب مسار: ${room.entrance}</span></div>`;
}

document.addEventListener('DOMContentLoaded', () => {
    showFloor('ground');
});

// 4. نسخ وصف الموقع الجغرافي
function copyCoordinates() {
    const text = "كلية الهندسة - جامعة حورس، دمياط الجديدة، محافظة دمياط، مصر (نطاق مبدئي قابل للتحديث مع الجامعة)";
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            alert("تم نسخ وصف الموقع الجغرافي بنجاح!");
        });
    } else {
        alert(text);
    }
}

// 5. الأكورديون وحاسبة GPA
function toggleAcc(header) {
    const item = header.parentElement;
    item.classList.toggle('active');
}

function addCourseRow() {
    const container = document.getElementById('gpaCourses');
    const row = document.createElement('div');
    row.className = 'gpa-row';
    row.innerHTML = `
        <input type="text" placeholder="اسم المادة (اختياري)" class="course-name">
        <select class="course-credits">
            <option value="3">3 ساعات</option>
            <option value="2">2 ساعة</option>
            <option value="4">4 ساعات</option>
            <option value="1">1 ساعة</option>
        </select>
        <select class="course-grade">
            <option value="4.0">A / A+ (4.0)</option>
            <option value="3.7">A- (3.7)</option>
            <option value="3.3">B+ (3.3)</option>
            <option value="3.0">B (3.0)</option>
            <option value="2.7">B- (2.7)</option>
            <option value="2.3">C+ (2.3)</option>
            <option value="2.0">C (2.0)</option>
            <option value="1.7">C- (1.7)</option>
            <option value="1.0">D (1.0)</option>
            <option value="0.0">F (0.0)</option>
        </select>
    `;
    container.appendChild(row);
}

function calculateGPA() {
    const credits = document.querySelectorAll('.course-credits');
    const grades = document.querySelectorAll('.course-grade');
    
    let totalPoints = 0;
    let totalCredits = 0;

    for (let i = 0; i < credits.length; i++) {
        const c = parseFloat(credits[i].value);
        const g = parseFloat(grades[i].value);
        totalPoints += (c * g);
        totalCredits += c;
    }

    const gpa = totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : "0.00";
    document.getElementById('gpaResult').innerHTML = `المعدل الفصلي المتوقع: <span>${gpa}</span> من 4.00`;
}

// 6. قائمة الموبايل ونموذج التواصل
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.getElementById('navLinks');

if (mobileMenu) {
    mobileMenu.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('studentName').value;
        const dept = document.getElementById('studentDept').value;
        const type = document.getElementById('msgType').value;
        alert(`تم استلام رسالتك بنجاح يا ${name} (${dept})!\nتم توجيه "${type}" إلى اللجنة المختصة باتحاد طلاب الهندسة.`);
        contactForm.reset();
    });
}

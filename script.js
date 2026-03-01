const contentData = {
    // TSA
    'Toán học (TSA)': ['Hàm số chuyên sâu', 'Tư duy hình học', 'Xác suất & Thống kê'],
    'Đọc Hiểu (TSA)': ['Phân tích ngữ liệu', 'Logic phát biểu', 'Ngôn ngữ học'],
    
    // ĐGNL HN (HSA)
    'Định lượng HSA': ['Toán học HSA 1', 'Toán học HSA 2', 'Tư duy định lượng'],
    'Định tính HSA': ['Văn học HSA', 'Ngôn ngữ HSA'],
    
    // ĐGNL TPHCM (V-ACT)
    'Toán học VACT': ['Logic VACT', 'Phân tích số liệu', 'Toán ứng dụng'],
    
    // ĐGNL SƯ PHẠM
    'Toán học (SP)': ['Giải tích Sư Phạm', 'Đại số Sư Phạm', 'Hình học Sư Phạm'],
    'Ngữ Văn (SP)': ['Nghị luận văn học SP', 'Đọc hiểu văn bản SP'],
    'Tiếng Anh (SP)': ['Lexico-Grammar', 'Reading Skills'],
    
    // THPT QG
    'Toán học THPT': ['Khảo sát hàm số', 'Số phức', 'Oxyz'],
    
    // Khác
    'IELTS': ['Listening Practice', 'Writing Task 1 & 2'],
    'SAT': ['Digital SAT Math', 'Reading & Writing'],
    'Bấm máy Casio': ['Casio giải nhanh 12', 'Mẹo trắc nghiệm Casio']
};

// Cấu trúc danh mục khi bấm vào 6 khối lớn ở trang chủ
const mainCategories = {
    'TSA': ['Toán học (TSA)', 'Đọc Hiểu (TSA)', 'Khoa học (TSA)', 'Đề minh họa (TSA)'],
    'DGNL': [
        'Định lượng HSA', 'Định tính HSA', 'Đề minh họa HSA',
        'Toán học VACT', 'Tiếng Việt VACT', 'Đề minh họa VACT',
        'Toán học (SP)', 'Ngữ Văn (SP)', 'Tiếng Anh (SP)'
    ],
    'THPTQG': ['Toán học THPT', 'Ngữ Văn', 'Ngoại ngữ', 'Vật lý', 'Hóa học'],
    'IELTS': ['Listening', 'Reading', 'Writing', 'Speaking'],
    'SAT': ['Math', 'Reading & Writing'],
    'CASIO': ['Cơ bản', 'Nâng cao']
};

const homeSection = document.getElementById('home-grid');
const detailSection = document.getElementById('detail-view');
const viewTitle = document.getElementById('view-title');
const viewGrid = document.getElementById('view-items');

// Khi bấm vào menu con (vào thẳng bài tập)
function showSub(name) {
    homeSection.classList.add('hidden');
    detailSection.classList.remove('hidden');
    viewTitle.innerText = name;
    
    const items = contentData[name] || ["Nội dung đang cập nhật..."];
    renderGrid(items, "bài học");
}

// Khi bấm vào 6 khối lớn (vào danh sách môn)
function showMain(type) {
    homeSection.classList.add('hidden');
    detailSection.classList.remove('hidden');
    viewTitle.innerText = "Danh mục: " + type;
    
    const subCategories = mainCategories[type] || [];
    renderGrid(subCategories, "môn học");
}

function renderGrid(list, type) {
    viewGrid.innerHTML = '';
    list.forEach(item => {
        const card = document.createElement('div');
        card.className = 'clay-card';
        card.innerHTML = `<h3>${item}</h3><p>Xem ${type} →</p>`;
        // Nếu là danh sách môn học thì bấm vào ra bài học, nếu là bài học thì alert
        card.onclick = () => {
            if (contentData[item]) showSub(item);
            else alert("Bạn đang mở: " + item);
        };
        viewGrid.appendChild(card);
    });
}

function goHome() {
    homeSection.classList.remove('hidden');
    detailSection.classList.add('hidden');
}
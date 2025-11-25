// --- DATA PERMAINAN ---

// 1. Daftar Semua Komponen yang bisa dipilih di Carousel
const components = [
    { id: 'kateter', name: 'KATETER', img: 'gambar/kateter.png' },
    { id: 'cup', name: 'MENSTRUAL CUP', img: 'gambar/mc.png' },
    { id: 'kondom', name: 'KONDOM', img: 'gambar/kondom.png' },
    { id: 'urinebag', name: 'URINE BAG', img: 'gambar/ub.png' },
    { id: 'nacl', name: 'NACL', img: 'gambar/nacl.png' },
    { id: 'spuit', name: 'SPUIT 60 CC', img: 'gambar/spuit.png' },
    { id: 'lengkap', name: 'ALAT UBT', img: 'gambar/lengkap.png' },
    { id: 'balon', name: 'ISI BALON', img: 'gambar/balon.png' },
];

// 2. Skenario Langkah (Urutan Pemasangan)
const steps = [
    {
        stepId: 1,
        instruction: "Gunakan handscoon terlebih dahulu dan siapkan kateter di meja operasi.",
        requiredId: 'kateter', // ID komponen yang harus di-drop
        // Gambar Meja Operasi SETELAH berhasil drop langkah ini
        resultImage: 'gambar/mo-kateter.png' 
    },
    {
        stepId: 2,
        instruction: "Pasang menstrual cup pada kateter yang fungsinya sebagai wadah penampung darah pascapersalinan untuk dialirkan menuju urine bag.",
        requiredId: 'cup',
        resultImage: 'gambar/mo-mc.png'
    },
    {
        stepId: 3,
        instruction: "Posisikan kondom pada ujung kateter dan clip agar kondom tidak lepas untuk membentuk balon.",
        requiredId: 'kondom',
        resultImage: 'gambar/mo-kondom.png'
    },
    {
        stepId: 4,
        instruction: "Sambungkan urine bag pada threeway stopcock. Urine bag berfungsi sebagai tempat darah pascapersalinan.",
        requiredId: 'urinebag',
        resultImage: 'gambar/mo-ub.png'
    },
    {
        stepId: 5,
        instruction: "Siapkan urine bag yang berisikan NaCl atau langsung cairan NaCl tanpa dipindah ke tempat lain. NaCl berfungsi sebagai cairan pengisi balon untuk menghentikan perdarahan.",
        requiredId: 'nacl',
        resultImage: 'gambar/mo-nacl.png'
    },
    {
        stepId: 6,
        instruction: "Jika cairan NaCl masih di dalam tempat aslinya, spuit 60 cc berfungsi menyalurkan NaCl ke kondom untuk mengembangkan balon.",
        requiredId: 'spuit',
        resultImage: 'gambar/mo-spuit.png'
    },
    {
        stepId: 7,
        instruction: "Setelah alat UBT secara keseluruhan sudah berhasil di rancang, masukkan ujung kateter yang telah dipasang kondom dan menstrual cup ke dalam vagina dan komponen lainnya berada di luar vagina. Posisikan dengan tepat.",
        requiredId: 'lengkap',
        resultImage: 'gambar/mo-lengkap.png'
    },
    {
        stepId: 8,
        instruction: "Jika cairan NaCl masih di dalam tempat aslinya maka langsung alirkan ke kondom di dalam vagina dan jika cairan NaCl berada di dalam urine bag maka tarik dan dorong spuit untuk melepaskan cairan NaCl menuju ke kondom di dalam vagina untuk dijadikan balon penghadang perdarahan pascapersalinan.",
        requiredId: 'balon',
        resultImage: 'gambar/mo-balon.png'
    }
];

// --- VARIABEL STATE ---
let currentStepIndex = 0;
let currentComponentIndex = 0;
let isStepCompleted = false;

// --- DOM ELEMENTS ---
const instructionText = document.getElementById('instruction-text');
const mainImage = document.getElementById('main-display-img');
const successMsg = document.getElementById('success-msg');
const btnNext = document.getElementById('btn-next-step');
const btnFinish = document.getElementById('btn-finish');

// Carousel Elements
const compImg = document.getElementById('draggable-item');
const compName = document.getElementById('component-name');

// --- FUNGSI INIT ---
function initGame() {
    updateInstruction();
    updateCarousel();
}

// --- LOGIKA CAROUSEL (Slide Kiri Kanan) ---
function updateCarousel() {
    const item = components[currentComponentIndex];
    compName.innerText = item.name;
    compImg.src = item.img;
    compImg.setAttribute('data-id', item.id); // Simpan ID di atribut gambar
}

function nextComponent() {
    currentComponentIndex = (currentComponentIndex + 1) % components.length;
    updateCarousel();
}

function prevComponent() {
    currentComponentIndex = (currentComponentIndex - 1 + components.length) % components.length;
    updateCarousel();
}

// --- LOGIKA DRAG AND DROP ---
function allowDrop(ev) {
    ev.preventDefault(); // Wajib agar bisa di-drop
}

function drag(ev) {
    // Kirim ID komponen yang sedang di-drag
    ev.dataTransfer.setData("text", ev.target.getAttribute('data-id'));
}

function drop(ev) {
    ev.preventDefault();
    
    // Jika langkah ini sudah selesai, jangan lakukan apa-apa
    if (isStepCompleted) return;

    const draggedId = ev.dataTransfer.getData("text");
    const currentStepData = steps[currentStepIndex];

    // Cek apakah ID yang didrop BENAR
    if (draggedId === currentStepData.requiredId) {
        // BENAR!
        isStepCompleted = true;
        
        // 1. Tampilkan Pesan Sukses
        successMsg.style.display = 'flex';
        
        // 2. Ganti Gambar Utama
        mainImage.src = currentStepData.resultImage;
        
        // 3. Tampilkan Tombol Selanjutnya / Lihat Hasil
        if (currentStepIndex < steps.length - 1) {
            btnNext.style.display = 'block';
        } else {
            btnFinish.style.display = 'block';
        }

    } else {
        // SALAH!
        alert("Komponen yang Anda pilih salah! Silakan baca instruksi lagi.");
    }
}

// --- LOGIKA TOMBOL SELANJUTNYA ---
function nextStep() {
    currentStepIndex++;
    isStepCompleted = false;
    
    // Reset Tampilan
    successMsg.style.display = 'none';
    btnNext.style.display = 'none';
    
    updateInstruction();
}

function updateInstruction() {
    instructionText.innerText = steps[currentStepIndex].instruction;
}

// --- LOGIKA TOMBOL LIHAT HASIL ---
function finishGame() {
    // 1. SIMPAN DATA KE RIWAYAT (LocalStorage)
    let history = JSON.parse(localStorage.getItem('gameHistory')) || [];
    
    // Kita masukkan data sesuai format yang diminta
    history.push({
        game: "Tarik dan Letakkan (Berhasil Dimainkan)",       // Nama Game
        date: new Date().toLocaleString() // Tanggal main
    });
    
    // Simpan kembali ke browser
    localStorage.setItem('gameHistory', JSON.stringify(history));

    // 2. PINDAH KE HALAMAN HASIL
    window.location.href = 'hasil-dnd.html'; 
}

// Jalankan saat load
window.onload = initGame;
// --- DATA SOAL (5 Soal) ---
const questions = [
    {
        question: "Indikasi utama pemasangan UBT di fasilitas kesehatan tingkat pertama adalah ...",
        options: {
            a: "a. Perdarahan pascapersalinan akibat robekan serviks.",
            b: "b. Perdarahan pascapersalinan akibat atonia uteri yang tidak merespons uterotonika.",
            c: "c. Semua kasus perdarahan >500 mL setelah bayi lahir.",
            d: "d. Sebagai tindakan rutin untuk mencegah PPH pada pasien risiko tinggi."
        },
        correct: "b"
    },
    {
        question: "Berikut ini yang merupakan kontraindikasi absolut untuk pemasangan UBT adalah ...",
        options: {
            a: "a. Riwayat seksio sesarea sebelumnya.",
            b: "b. Kehamilan ganda.",
            c: "c. Kecurigaan adanya ruptur uteri.",
            d: "d. Pasien dengan hipertensi dalam kehamilan."
        },
        correct: "c"
    },
    {
        question: "Volume cairan steril yang direkomendasikan untuk diisikan ke dalam balon UBT rakitan adalah ...",
        options: {
            a: "a. Tepat 100 mL.",
            b: "b. Tepat 250 mL.",
            c: "c. Bertahap hingga 300-500 mL sambil mengevaluasi perdarahan.",
            d: "d. Sebanyak mungkin hingga balon terasa sangat kencang."
        },
        correct: "c"
    },
    {
        question: "Seorang pasien dengan PPH karena atonia uteri telah dipasang UBT dan diisi dengan 400 mL NaCl. Lima belas menit kemudian, perdarahan masif masih berlanjut dari vagina. Langkah manajemen selanjutnya yang paling tepat adalah ...",
        options: {
            a: "a. Menambah volume balon menjadi 600 mL.",
            b: "b. Memulai infus oksitosin dosis tinggi.",
            c: "c. Mengganggap UBT gagal dan segera mempersiapkan rujukan darurat.",
            d: "d. Melakukan kompresi bimanual eksternal."
        },
        correct: "c"
    },
    {
        question: "Tindakan pertama yang harus dilakukan sebelum pemasangan UBT pada pasien PPH adalah ...",
        options: {
            a: "a. Memberikan antibiotik profilaksis.",
            b: "b. Memastikan kandung kemih pasien kosong.",
            c: "c. Memasang infus jalur kedua.",
            d: "d. Menyiapkan surat rujukan."
        },
        correct: "b"
    }
];

// --- VARIABEL STATE ---
let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 90; // 1 menit 30 detik
let timerInterval;
let selectedOption = null; // Menyimpan jawaban yang dipilih user sementara

// --- DOM ELEMENTS ---
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const scoreDisplay = document.getElementById('score-value');
const timerDisplay = document.getElementById('timer-value');
const btnKirim = document.getElementById('btn-kirim');

// --- FUNGSI UTAMA ---

// 1. Inisialisasi Kuis
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    timeLeft = 90;
    scoreDisplay.innerText = score;
    startTimer();
    loadQuestion();
}

// 2. Load Pertanyaan ke Layar
function loadQuestion() {
    // Reset state
    selectedOption = null;
    btnKirim.disabled = false;
    btnKirim.innerText = "KIRIM";
    optionsContainer.innerHTML = ""; // Bersihkan opsi lama

    // Ambil data soal saat ini
    const currentData = questions[currentQuestionIndex];
    questionText.innerText = currentData.question;

    // Buat tombol opsi (A, B, C, D)
    for (const [key, value] of Object.entries(currentData.options)) {
        const button = document.createElement('button');
        button.innerText = value;
        button.classList.add('option-btn');
        button.setAttribute('data-key', key);
        
        // Event klik pada opsi
        button.onclick = () => selectOption(button, key);
        
        optionsContainer.appendChild(button);
    }
}

// 3. Logika Memilih Jawaban (Visual Selection)
function selectOption(buttonElement, key) {
    // Hapus kelas 'selected' dari semua tombol
    const allButtons = document.querySelectorAll('.option-btn');
    allButtons.forEach(btn => btn.classList.remove('selected'));

    // Tambah kelas 'selected' ke tombol yang diklik
    buttonElement.classList.add('selected');
    selectedOption = key;
}

// 4. Logika Tombol KIRIM
function submitAnswer() {
    if (!selectedOption) {
        alert("Silakan pilih jawaban terlebih dahulu!");
        return;
    }

    // Matikan tombol kirim agar tidak spam klik
    btnKirim.disabled = true;
    stopTimer(); // Stop timer sementara saat validasi

    const currentData = questions[currentQuestionIndex];
    const allButtons = document.querySelectorAll('.option-btn');

    // Cek Jawaban
    let isCorrect = false;
    if (selectedOption === currentData.correct) {
        score += 20; // Tambah skor (misal 10 poin per soal)
        scoreDisplay.innerText = score;
        isCorrect = true;
    }

    // Visualisasi Jawaban (Tunjukkan Benar & Salah)
    allButtons.forEach(btn => {
        const btnKey = btn.getAttribute('data-key');
        
        // Jika ini adalah jawaban yang benar, warnai HIJAU
        if (btnKey === currentData.correct) {
            btn.classList.add('correct');
        }
        
        // Jika ini jawaban yang dipilih user TAPI salah, warnai MERAH
        if (btnKey === selectedOption && !isCorrect) {
            btn.classList.add('wrong');
        }
    });

    // Delay 2 Detik, lalu pindah ke soal berikutnya
    setTimeout(() => {
        nextQuestion();
    }, 2000);
}

// 5. Pindah ke Soal Berikutnya
function nextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        loadQuestion();
        startTimer(); // Lanjutkan timer
    } else {
        endQuiz();
    }
}

// 6. Timer Logic
function startTimer() {
    clearInterval(timerInterval); // Pastikan tidak ada timer ganda
    timerInterval = setInterval(() => {
        timeLeft--;
        
        // Format Waktu (MM:SS)
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        timerDisplay.innerText = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            endQuiz();
        }
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
}

// 7. Reset Kuis (Tombol Muat Ulang)
function resetQuiz() {
    stopTimer();
    if (confirm("Apakah Anda yakin ingin mengulang kuis dari awal?")) {
        startQuiz();
    } else {
        startTimer(); // Jika batal, lanjut timer
    }
}

// 8. Selesai Kuis
function endQuiz() {
    stopTimer();
    
    // Ambil waktu terakhir dari layar
    let finalTime = document.getElementById('timer-value').innerText; 

    // 1. SIMPAN SKOR & WAKTU KE LOCALSTORAGE
    let history = JSON.parse(localStorage.getItem('gameHistory')) || [];
    
    history.push({
        game: "Kuis Pilihan Ganda",
        score: score,
        time: finalTime, // Kita simpan waktunya di sini
        date: new Date().toLocaleString()
    });
    
    localStorage.setItem('gameHistory', JSON.stringify(history));

    // 2. TAMPILKAN HASIL DI LAYAR (Sama seperti sebelumnya)
    questionText.innerText = "Kuis Selesai!";
    optionsContainer.innerHTML = `
        <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; width: 100%; height: 100%;">
            <h3 style="color: #1f3f5f; font-size: 1.5rem; margin-bottom: 10px; font-weight: 700;">
                Skor Akhir Anda: ${score}
            </h3>
            <p style="color: #666; margin-bottom: 30px; font-size: 1rem;">
                Data Tersimpan di Riwayat Permainan. Waktu Selesai: ${finalTime}
            </p>
            <button onclick="location.reload()" 
                    style="background-color: #1f3f5f; color: white; padding: 15px 40px; border-radius: 30px; border: none; font-weight: 700; cursor: pointer; font-size: 1rem; box-shadow: 0 4px 6px rgba(0,0,0,0.1); transition: background 0.3s;">
                Main Lagi
            </a>
        </div>
    `;
    btnKirim.style.display = 'none';
}

// --- JALANKAN SAAT HALAMAN DIMUAT ---
window.onload = startQuiz;
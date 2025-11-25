// KAMUS BAHASA
const translations = {
    'id': {
        'nav_lang': 'BAHASA',
        'nav_info': 'INFORMASI',
        'nav_report': 'LAPOR KENDALA',
        'nav_home': 'HALAMAN UTAMA',
        'nav_reload': 'MUAT ULANG',
        'nav_back_game': 'KEMBALI KE PERMAINAN',
        
        'hero_title1': 'Memberdayakan',
        'hero_title2': 'Menyelamatkan Nyawa',
        'hero_title3': 'Peduli UBT',
        'hero_desc': 'Memberdayakan tenaga kesehatan dengan pengetahuan dan keterampilan yang tepat agar mampu melakukan pemasangan UBT secara aman, cepat, dan efektif.',
        
        'btn_start': 'MULAI PERMAINAN SIMULASI',
        'btn_history': 'RIWAYAT PERMAINAN',
        
        'menu_video': 'Video Pembelajaran',
        'menu_shop': 'Belanja UBT',
        'menu_about': 'Tentang Kami'
    },
    'en': {
        'nav_lang': 'LANGUAGE',
        'nav_info': 'INFORMATION',
        'nav_report': 'REPORT ISSUE',
        'nav_home': 'HOME PAGE',
        'nav_reload': 'RELOAD',
        'nav_back_game': 'BACK TO GAME',

        'hero_title1': 'Empowering',
        'hero_title2': 'Saving Lives',
        'hero_title3': 'Care for UBT',
        'hero_desc': 'Empowering healthcare professionals with the right knowledge and skills to perform UBT insertion safely, quickly, and effectively.',

        'btn_start': 'START SIMULATION GAME',
        'btn_history': 'GAME HISTORY',

        'menu_video': 'Learning Video',
        'menu_shop': 'Shop UBT',
        'menu_about': 'About Us'
    },
    'tw': {
        'nav_lang': '語言',
        'nav_info': '資訊',
        'nav_report': '回報問題',
        'nav_home': '首頁',
        'nav_reload': '重新加載',
        'nav_back_game': '返回遊戲',

        'hero_title1': '賦權',
        'hero_title2': '拯救生命',
        'hero_title3': '關愛 UBT',
        'hero_desc': '賦予醫療專業人員正確的知識和技能，以便安全、快速且有效地進行 UBT 置入。',

        'btn_start': '開始模擬遊戲',
        'btn_history': '遊戲記錄',

        'menu_video': '教學影片',
        'menu_shop': '購買 UBT',
        'menu_about': '關於我們'
    },
    'jp': {
        'nav_lang': '言語',
        'nav_info': '情報',
        'nav_report': '問題を報告',
        'nav_home': 'ホームページ',
        'nav_reload': 'リロード',
        'nav_back_game': 'ゲームに戻る',

        'hero_title1': 'エンパワーメント',
        'hero_title2': '命を救う',
        'hero_title3': 'UBTケア',
        'hero_desc': '医療従事者がUBTの挿入を安全、迅速、かつ効果的に行えるよう、適切な知識と技術を提供します。',

        'btn_start': 'シミュレーション開始',
        'btn_history': 'ゲーム履歴',

        'menu_video': '学習ビデオ',
        'menu_shop': 'UBTを購入',
        'menu_about': '私たちについて'
    },
    'kr': {
        'nav_lang': '언어',
        'nav_info': '정보',
        'nav_report': '문제 신고',
        'nav_home': '홈페이지',
        'nav_reload': '새로 고침',
        'nav_back_game': '게임으로 돌아가기',

        'hero_title1': '권한 부여',
        'hero_title2': '생명을 구하다',
        'hero_title3': 'UBT 케어',
        'hero_desc': '의료 전문가가 UBT 삽입을 안전하고 신속하며 효과적으로 수행할 수 있도록 올바른 지식과 기술을 제공합니다.',

        'btn_start': '시뮬레이션 게임 시작',
        'btn_history': '게임 기록',

        'menu_video': '학습 비디오',
        'menu_shop': 'UBT 쇼핑',
        'menu_about': '회사 소개'
    },
    'de': {
        'nav_lang': 'SPRACHE',
        'nav_info': 'INFORMATION',
        'nav_report': 'PROBLEM MELDEN',
        'nav_home': 'STARTSEITE',
        'nav_reload': 'NEU LADEN',
        'nav_back_game': 'ZURÜCK ZUM SPIEL',

        'hero_title1': 'Ermächtigung',
        'hero_title2': 'Leben Retten',
        'hero_title3': 'UBT Pflege',
        'hero_desc': 'Befähigung von medizinischem Fachpersonal mit dem richtigen Wissen und den Fähigkeiten, um UBT sicher, schnell und effektiv einzusetzen.',

        'btn_start': 'SIMULATION STARTEN',
        'btn_history': 'SPIELVERLAUF',

        'menu_video': 'Lernvideo',
        'menu_shop': 'UBT Kaufen',
        'menu_about': 'Über Uns'
    }
};

// FUNGSI MENGUBAH BAHASA
function setLanguage(lang) {
    // 1. Simpan pilihan ke LocalStorage (agar tidak reset saat pindah halaman)
    localStorage.setItem('selectedLang', lang);

    // 2. Ambil semua elemen yang punya atribut data-i18n
    const elements = document.querySelectorAll('[data-i18n]');
    
    // 3. Loop dan ganti teksnya
    elements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang][key]) {
            // Jika elemen adalah input (placeholder), ganti placeholdernya
            if(element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translations[lang][key];
            } else {
                // Jika elemen teks biasa
                element.innerText = translations[lang][key];
            }
        }
    });

    // 4. Update Teks Menu Bahasa di Header
    const currentLangLabel = document.getElementById('current-lang');
    if(currentLangLabel) {
        // Tampilkan kode bahasa atau nama bahasa (opsional)
        currentLangLabel.innerText = lang.toUpperCase(); 
    }
}

// JALANKAN SAAT HALAMAN DIMUAT
document.addEventListener('DOMContentLoaded', () => {
    // Cek apakah ada bahasa yang tersimpan, jika tidak pakai 'id' (Indonesia)
    const savedLang = localStorage.getItem('selectedLang') || 'id';
    setLanguage(savedLang);
});
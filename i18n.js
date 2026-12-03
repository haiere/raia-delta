/* ============================================================
   Raia Delta v1.2.6 | i18n
   Updated: 
   Languages: Bahasa Indonesia (id) and English (en)

   API:
     i18n.t(key, vars)        Returns the translated text. {name} placeholders are replaced from vars.
     i18n.setLang(lang)       Switches the language, saves the choice, and updates the page.
     i18n.getLang()           Returns the current language code.
     i18n.formatNumber(n)     Formats a number for the current language.
     i18n.applyTranslations() Updates every element that has a data-i18n attribute.

   Attributes used in HTML:
     data-i18n="key"                 Sets textContent.
     data-i18n-html="key"            Sets innerHTML. Use only for trusted, static strings.
     data-i18n-attr="attr:key;..."   Sets one or more attributes, e.g. aria-label:action.copy

   Event:
     document "langchange" is dispatched after every language switch.
   ============================================================ */

(function (window, document) {
    'use strict';

    var SUPPORTED = ['id', 'en'];
    var DEFAULT_LANG = 'en';
    var STORAGE_KEY = 'raia-delta-lang';

    var messages = {
        id: {
            /* Meta */
            'meta.title': 'Raia Delta v1.2.6 | Pembanding Teks Online Gratis',
            'meta.description': 'Raia Delta adalah pembanding teks online gratis yang mengutamakan privasi. Bandingkan kode, teks, dan file dengan perbedaan per baris atau per kata. Cepat, sederhana, dan diproses di browser kamu.',
            'meta.ogDescription': 'Bandingkan teks, kode, dan file dengan perbedaan per baris atau per kata. Mengutamakan privasi, ringan, dan diproses langsung di browser kamu.',
            'meta.twitterDescription': 'Bandingkan teks, kode, dan file per baris atau per kata dengan alat browser yang cepat dan mengutamakan privasi.',

            /* Accessibility */
            'a11y.skip': 'Lewati ke konten utama',

            /* Header and navigation */
            'header.logoAlt': 'Logo Haiere',
            'header.homeAria': 'Beranda Raia Delta',
            'nav.main': 'Navigasi utama',
            'nav.mobile': 'Navigasi seluler',
            'nav.compare': 'Bandingkan',
            'nav.privacy': 'Privasi',
            'nav.start': 'Mulai',
            'nav.support': 'Dukung',
            'nav.supportFull': 'Dukung proyek ini',
            'nav.supportAria': 'Dukung Raia Delta lewat Buy Me a Coffee',
            'nav.toggleMenu': 'Buka atau tutup menu navigasi',
            'nav.language': 'Ganti bahasa ke English',
            'stats.aria': 'Statistik perbedaan',
            'stat.removed': '{count} dihapus',
            'stat.added': '{count} ditambahkan',

            /* Hero */
            'hero.titleLine1': 'Bandingkan Teks',
            'hero.titleLine2': 'Dengan Jelas',
            'hero.desc': 'Temukan perubahan pada teks, kode, dan file dengan perbandingan per baris atau per kata yang akurat. Cepat, sederhana, dan diproses langsung di browser kamu.',
            'hero.cta.compare': 'Bandingkan sekarang',
            'hero.cta.type': 'Mulai mengetik',
            'hero.note': 'Tanpa akun · Teks tidak disimpan · Bisa dipakai di desktop dan HP',

            /* Actions shared across the UI */
            'action.compare': 'Bandingkan',
            'action.swap': 'Tukar',
            'action.clear': 'Hapus',
            'action.upload': 'Unggah',
            'action.copy': 'Salin',
            'action.export': 'Ekspor',

            /* Toolbar */
            'toolbar.aria': 'Kontrol perbandingan teks',
            'toolbar.mode': 'Mode',
            'toolbar.modeAria': 'Mode perbandingan',
            'toolbar.view': 'Tampilan',
            'toolbar.viewAria': 'Tampilan hasil',
            'mode.line': 'Baris',
            'mode.word': 'Kata',
            'view.split': 'Terpisah',
            'view.unified': 'Gabungan',
            'option.ignoreCase': 'Abaikan huruf besar-kecil',
            'option.ignoreWhitespace': 'Abaikan spasi',

            /* Input panes */
            'pane.originalLabel': 'Teks asli',
            'pane.changedLabel': 'Teks yang diubah',
            'pane.originalAria': 'Teks asli',
            'pane.changedAria': 'Teks yang diubah',
            'pane.originalPlaceholder': 'Tempel atau ketik teks asli di sini…',
            'pane.changedPlaceholder': 'Tempel atau ketik teks yang diubah di sini…',
            'pane.uploadOriginalAria': 'Unggah file teks asli',
            'pane.uploadChangedAria': 'Unggah file teks yang diubah',
            'pane.clearOriginalAria': 'Hapus teks asli',
            'pane.clearChangedAria': 'Hapus teks yang diubah',
            'pane.count': '{count} karakter',

            /* Diff output */
            'diff.title': 'Hasil perbandingan',
            'diff.copyAria': 'Salin hasil sebagai teks biasa',
            'diff.exportAria': 'Unduh hasil perbandingan',
            'diff.placeholder': 'Isi kedua kolom teks lalu tekan <strong>Bandingkan</strong>.<br />Perbandingan otomatis aktif saat kamu mengetik.',
            'diff.columnOriginal': 'Asli',
            'diff.columnChanged': 'Diubah',
            'diff.sync': 'SINKRON',

            /* Info section */
            'info.title': 'Alat pembanding teks yang sederhana',
            'info.desc': 'Raia Delta membantu developer, penulis, pelajar, dan peneliti menemukan perubahan antara dua versi teks atau kode dengan cepat. Gunakan mode baris untuk file dan dokumen, atau mode kata untuk perubahan kalimat yang lebih detail.',
            'feature.privacy.title': 'Mengutamakan privasi',
            'feature.privacy.desc': 'Perbandingan teks dijalankan langsung di browser kamu.',
            'feature.dev.title': 'Ramah untuk developer',
            'feature.dev.desc': 'Bandingkan HTML, CSS, JavaScript, JSON, Markdown, dan lainnya.',
            'feature.fast.title': 'Cepat dan ringan',
            'feature.fast.desc': 'Tidak perlu akun, instalasi, atau pengaturan yang rumit.',

            /* Footer */
            'footer.logoAlt': 'Logo Haiere',
            'footer.tagline': 'Setiap perubahan jadi jelas',
            'footer.privacy': 'Privasi',
            'footer.cookie': 'Kebijakan Cookie',
            'footer.support': 'Dukung proyek ini',
            'footer.supportPrompt': 'Suka dengan Raia Delta?',
            'footer.supportButton': 'Traktir kopi',
            'footer.supportAria': 'Traktir Haiere kopi',
            'footer.terms': 'Ketentuan',
            'footer.connect': 'Hubungi',
            'footer.donate': 'Donasi',
            'footer.donateAria': 'Donasi untuk Muhaajir',
            'footer.copyright': '©2026 Muhaajir Made With Love',

            /* Toast notifications */
            'toast.copied': 'Tersalin!',
            'toast.diffCopied': 'Hasil berhasil disalin!',
            'toast.copyEmpty': 'Belum ada yang bisa disalin.',
            'toast.copyFailed': 'Gagal menyalin.',
            'toast.exported': 'Hasil berhasil diekspor!',
            'toast.exportEmpty': 'Belum ada yang bisa diekspor.',
            'toast.cleared': 'Semua teks dihapus',
            'toast.swapped': 'Teks ditukar',
            'toast.loaded': 'Berhasil dimuat: {name}',
            'toast.readFailed': 'Gagal membaca file.',
            'toast.cookieAccepted': 'Cookie diterima ✓',
            'toast.cookieDeclined': 'Cookie ditolak',

            /* Errors */
            'error.libraryMissing': 'Pustaka jsDiff gagal dimuat. Periksa koneksi internet kamu.',
            'error.diff': 'Terjadi kesalahan saat membandingkan: {message}',

            /* Cookie banner */
            'cookie.aria': 'Pemberitahuan cookie',
            'cookie.text': 'Kami menggunakan cookie untuk meningkatkan pengalaman kamu. Dengan melanjutkan, kamu menyetujui <a href="https://raia-footer.netlify.app/#cookie" rel="noopener noreferrer">kebijakan cookie kami</a>.',
            'cookie.decline': 'Tolak',
            'cookie.accept': 'Terima'
        },

        en: {
            /* Meta */
            'meta.title': 'Raia Delta v1.2.6 | Free Online Text Diff Checker',
            'meta.description': 'Raia Delta is a free, privacy-first online text diff checker for comparing code, text, and files with line or word-level differences. Fast, simple, and processed entirely in your browser.',
            'meta.ogDescription': 'Compare text, code, and files with fast line or word-level differences. Privacy-first, lightweight, and processed locally in your browser.',
            'meta.twitterDescription': 'Compare text, code, and files with line or word-level differences in a fast, privacy-first browser tool.',

            /* Accessibility */
            'a11y.skip': 'Skip to main content',

            /* Header and navigation */
            'header.logoAlt': 'Haiere logo',
            'header.homeAria': 'Raia Delta home',
            'nav.main': 'Main navigation',
            'nav.mobile': 'Mobile navigation',
            'nav.compare': 'Compare',
            'nav.privacy': 'Privacy',
            'nav.start': 'Get Started',
            'nav.support': 'Support',
            'nav.supportFull': 'Support the Project',
            'nav.supportAria': 'Support Raia Delta on Buy Me a Coffee',
            'nav.toggleMenu': 'Toggle navigation menu',
            'nav.language': 'Switch language to Indonesian',
            'stats.aria': 'Diff statistics',
            'stat.removed': '{count} removed',
            'stat.added': '{count} added',

            /* Hero */
            'hero.titleLine1': 'Compare Text',
            'hero.titleLine2': 'With Clarity',
            'hero.desc': 'Find changes in text, code, and files with accurate line-level or word-level comparison. Fast, simple, and processed locally in your browser.',
            'hero.cta.compare': 'Compare Now',
            'hero.cta.type': 'Start Typing',
            'hero.note': 'No account required · No text storage · Works on desktop and mobile',

            /* Actions shared across the UI */
            'action.compare': 'Compare',
            'action.swap': 'Swap',
            'action.clear': 'Clear',
            'action.upload': 'Upload',
            'action.copy': 'Copy',
            'action.export': 'Export',

            /* Toolbar */
            'toolbar.aria': 'Text comparison controls',
            'toolbar.mode': 'Mode',
            'toolbar.modeAria': 'Diff comparison mode',
            'toolbar.view': 'View',
            'toolbar.viewAria': 'Diff result view',
            'mode.line': 'Line',
            'mode.word': 'Word',
            'view.split': 'Split',
            'view.unified': 'Unified',
            'option.ignoreCase': 'Ignore Case',
            'option.ignoreWhitespace': 'Ignore Whitespace',

            /* Input panes */
            'pane.originalLabel': 'Original Text',
            'pane.changedLabel': 'Changed Text',
            'pane.originalAria': 'Original text',
            'pane.changedAria': 'Changed text',
            'pane.originalPlaceholder': 'Paste or type the original text here…',
            'pane.changedPlaceholder': 'Paste or type the changed text here…',
            'pane.uploadOriginalAria': 'Upload original text file',
            'pane.uploadChangedAria': 'Upload changed text file',
            'pane.clearOriginalAria': 'Clear original text',
            'pane.clearChangedAria': 'Clear changed text',
            'pane.count': '{count} chars',

            /* Diff output */
            'diff.title': 'Diff Output',
            'diff.copyAria': 'Copy diff as plain text',
            'diff.exportAria': 'Download diff result',
            'diff.placeholder': 'Enter text in both panes and press <strong>Compare</strong>.<br />Live comparison is enabled while you type.',
            'diff.columnOriginal': 'Original',
            'diff.columnChanged': 'Changed',
            'diff.sync': 'SYNC',

            /* Info section */
            'info.title': 'A simple text comparison tool',
            'info.desc': 'Raia Delta helps developers, writers, students, and researchers quickly identify changes between two versions of text or code. Use line mode for files and documents, or word mode for detailed sentence-level changes.',
            'feature.privacy.title': 'Privacy-first',
            'feature.privacy.desc': 'Text comparison is designed to run locally in your browser.',
            'feature.dev.title': 'Developer-friendly',
            'feature.dev.desc': 'Compare HTML, CSS, JavaScript, JSON, Markdown, and more.',
            'feature.fast.title': 'Fast and lightweight',
            'feature.fast.desc': 'No account, installation, or complicated configuration is required.',

            /* Footer */
            'footer.logoAlt': 'Haiere logo',
            'footer.tagline': 'Where every change becomes clear',
            'footer.privacy': 'Privacy',
            'footer.cookie': 'Cookie Policy',
            'footer.support': 'Support the Project',
            'footer.supportPrompt': 'Enjoying Raia Delta?',
            'footer.supportButton': 'Buy Me a Coffee',
            'footer.supportAria': 'Buy Haiere a coffee',
            'footer.terms': 'Terms',
            'footer.connect': 'Connect',
            'footer.donate': 'Donate',
            'footer.donateAria': 'Donate to Muhaajir',
            'footer.copyright': '©2026 Muhaajir Made With Love',

            /* Toast notifications */
            'toast.copied': 'Copied!',
            'toast.diffCopied': 'Diff copied!',
            'toast.copyEmpty': 'Nothing to copy yet.',
            'toast.copyFailed': 'Could not copy.',
            'toast.exported': 'Diff exported!',
            'toast.exportEmpty': 'Nothing to export yet.',
            'toast.cleared': 'Cleared all text',
            'toast.swapped': 'Swapped texts',
            'toast.loaded': 'Loaded: {name}',
            'toast.readFailed': 'Failed to read file.',
            'toast.cookieAccepted': 'Cookies accepted ✓',
            'toast.cookieDeclined': 'Cookies declined',

            /* Errors */
            'error.libraryMissing': 'jsDiff library failed to load. Check your internet connection.',
            'error.diff': 'Diff error: {message}',

            /* Cookie banner */
            'cookie.aria': 'Cookie notice',
            'cookie.text': 'We use cookies to improve your experience. By continuing, you accept our <a href="https://raia-footer.netlify.app/#cookie" rel="noopener noreferrer">cookie policy</a>.',
            'cookie.decline': 'Decline',
            'cookie.accept': 'Accept'
        }
    };

    var currentLang = DEFAULT_LANG;

    function isSupported(lang) {
        return SUPPORTED.indexOf(lang) !== -1;
    }

    function readSavedLang() {
        try {
            return window.localStorage.getItem(STORAGE_KEY);
        } catch (e) {
            return null;
        }
    }

    function saveLang(lang) {
        try {
            window.localStorage.setItem(STORAGE_KEY, lang);
        } catch (e) {
            /* Storage is unavailable (for example in some private modes). The language still works for this visit. */
        }
    }

    function detectLang() {
        var saved = readSavedLang();
        if (isSupported(saved)) return saved;

        var browserLang = ((window.navigator && window.navigator.language) || '').slice(0, 2).toLowerCase();
        return browserLang === 'id' ? 'id' : DEFAULT_LANG;
    }

    function t(key, vars) {
        var dict = messages[currentLang] || messages[DEFAULT_LANG];
        var text = dict[key];

        if (text === undefined) text = messages[DEFAULT_LANG][key];
        if (text === undefined) return key;

        if (vars) {
            text = text.replace(/\{(\w+)\}/g, function (match, name) {
                return Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : match;
            });
        }
        return text;
    }

    function formatNumber(value) {
        return Number(value).toLocaleString(currentLang === 'id' ? 'id-ID' : 'en-US');
    }

    function applyTranslations(root) {
        var scope = root || document;

        scope.querySelectorAll('[data-i18n]').forEach(function (el) {
            el.textContent = t(el.getAttribute('data-i18n'));
        });

        scope.querySelectorAll('[data-i18n-html]').forEach(function (el) {
            el.innerHTML = t(el.getAttribute('data-i18n-html'));
        });

        scope.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
            el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
                var parts = pair.split(':');
                if (parts.length !== 2) return;
                el.setAttribute(parts[0].trim(), t(parts[1].trim()));
            });
        });

        if (!root) {
            document.documentElement.lang = currentLang;
            document.title = t('meta.title');
        }
    }

    function setLang(lang) {
        if (!isSupported(lang) || lang === currentLang) return;

        currentLang = lang;
        saveLang(lang);
        applyTranslations();
        document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: lang } }));
    }

    function getLang() {
        return currentLang;
    }

    function init() {
        currentLang = detectLang();
        applyTranslations();
    }

    window.i18n = {
        SUPPORTED: SUPPORTED.slice(),
        t: t,
        setLang: setLang,
        getLang: getLang,
        formatNumber: formatNumber,
        applyTranslations: applyTranslations
    };

    document.addEventListener('DOMContentLoaded', init);
})(window, document);
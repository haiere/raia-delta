/* ============================================================
   Raia Delta v1.2.6 | Smart Text Diff Checker
   Updated:
   Depends on: jsDiff, GSAP + ScrollTrigger, i18n.js
   ============================================================ */

/* ---------------- State ---------------- */
var diffMode = 'line';
var viewMode = 'split';
var debounceTimer = null;
var lastDiffResult = [];
var toastTimer = null;
var lastStats = null;
var splitScrollCleanup = null;

/* ---------------- Helpers ---------------- */

function t(key, vars) {
    return (window.i18n && window.i18n.t) ? window.i18n.t(key, vars) : key;
}

function storageGet(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
}

function storageSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) { /* storage unavailable */ }
}

/* ---------------- Boot ---------------- */
document.addEventListener('DOMContentLoaded', function () {
    bindLanguageToggles();
    syncLanguageToggles();
    initCookieBanner();
    initHeaderScroll();
    initHamburger();
    initRevealAnimations();
    updateCount('a');
    updateCount('b');

    document.addEventListener('langchange', onLanguageChange);

    console.log('%cRaia Delta v1.2.6', 'color:#3b82f6;font-weight:bold;font-size:14px');
    console.log('%cBuilt with care by Haiere & Hajir Studio', 'color:#94a3b8');
});

/* ---------------- Language ---------------- */
function bindLanguageToggles() {
    document.querySelectorAll('[data-lang-toggle]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var next = window.i18n.getLang() === 'id' ? 'en' : 'id';
            window.i18n.setLang(next);
        });
    });
}

function syncLanguageToggles() {
    var lang = window.i18n.getLang();
    var nextLabel = lang === 'id' ? 'EN' : 'ID';
    var nextName = lang === 'id' ? 'English' : 'Indonesian';
    var ariaText = lang === 'id' ? 'Ganti bahasa ke English' : 'Switch language to Indonesian';

    document.querySelectorAll('[data-lang-toggle]').forEach(function (btn) {
        var label = btn.querySelector('[data-lang-label]');
        if (label) label.textContent = nextLabel;
        btn.setAttribute('aria-label', ariaText);
        btn.setAttribute('title', ariaText);
        btn.setAttribute('lang', lang === 'id' ? 'en' : 'id');
        btn.setAttribute('data-next-lang', nextName);
    });
}

function onLanguageChange() {
    syncLanguageToggles();
    if (lastStats) {
        renderStats(lastStats);
    } else {
        updateStatPills(0, 0);
    }
    updateCount('a');
    updateCount('b');
    if (!lastDiffResult.length) {
        resetOutput();
    }
}

/* ---------------- Cookie Consent ---------------- */
function initCookieBanner() {
    var banner = document.getElementById('cookie-banner');
    var consent = storageGet('cookie-consent');
    if (!consent && banner) {
        setTimeout(function () { banner.classList.remove('hidden'); }, 800);
    }
}

function acceptCookies() {
    storageSet('cookie-consent', 'accepted');
    document.getElementById('cookie-banner').classList.add('hidden');
    showToast(t('toast.cookieAccepted'));
}

function declineCookies() {
    storageSet('cookie-consent', 'declined');
    document.getElementById('cookie-banner').classList.add('hidden');
    showToast(t('toast.cookieDeclined'));
}

/* ---------------- Header Scroll ---------------- */
function initHeaderScroll() {
    var header = document.getElementById('mainHeader');
    if (!header) return;
    var ticking = false;

    window.addEventListener('scroll', function () {
        if (!ticking) {
            window.requestAnimationFrame(function () {
                header.classList.toggle('scrolled', window.scrollY > 20);
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
}

/* ---------------- Hamburger Menu ---------------- */
function initHamburger() {
    var btn = document.getElementById('hamburgerBtn');
    var menu = document.getElementById('mobileMenu');
    if (!btn || !menu) return;

    function closeMenu() {
        menu.classList.remove('open');
        btn.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
    }

    btn.addEventListener('click', function () {
        var isOpen = menu.classList.toggle('open');
        btn.classList.toggle('open', isOpen);
        btn.setAttribute('aria-expanded', String(isOpen));
    });

    menu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && menu.classList.contains('open')) {
            closeMenu();
            btn.focus();
        }
    });

    document.addEventListener('click', function (e) {
        if (menu.classList.contains('open') &&
            !menu.contains(e.target) &&
            !btn.contains(e.target)) {
            closeMenu();
        }
    });
}

/* ---------------- Animations (GSAP) ---------------- */
/* Only opacity and transform are animated. gsap.matchMedia() keeps the motion
   off when the person asks for reduced motion, and reverts ScrollTriggers
   when the query stops matching. */
var motionMatch = null;

function initRevealAnimations() {
    if (!window.gsap || typeof gsap.matchMedia !== 'function') {
        return;
    }

    if (window.ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);
    }

    motionMatch = gsap.matchMedia();

    motionMatch.add('(prefers-reduced-motion: no-preference)', function () {
        /* Section and block reveals (hero and info copy only; forms, toolbar, and main buttons stay static) */
        gsap.utils.toArray('[data-reveal]').forEach(function (el) {
            gsap.fromTo(el,
                { opacity: 0, y: 16 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.6,
                    ease: 'power2.out',
                    clearProps: 'transform',
                    scrollTrigger: window.ScrollTrigger ? {
                        trigger: el,
                        start: 'top 92%',
                        once: true
                    } : undefined
                }
            );
        });

        /* Staggered feature cards */
        var cards = gsap.utils.toArray('[data-stagger]');
        if (cards.length) {
            gsap.fromTo(cards,
                { opacity: 0, y: 20 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.5,
                    ease: 'power2.out',
                    stagger: 0.1,
                    clearProps: 'transform',
                    scrollTrigger: window.ScrollTrigger ? {
                        trigger: cards[0].parentElement,
                        start: 'top 88%',
                        once: true
                    } : undefined
                }
            );
        }

        /* Scroll progress bar, scrubbed with scroll (scaleX is a transform) */
        if (window.ScrollTrigger) {
            var bar = document.createElement('div');
            bar.className = 'scroll-progress';
            bar.setAttribute('aria-hidden', 'true');
            document.body.appendChild(bar);

            gsap.fromTo(bar,
                { scaleX: 0 },
                {
                    scaleX: 1,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: document.documentElement,
                        start: 'top top',
                        end: 'bottom bottom',
                        scrub: 0.3
                    }
                }
            );
        }

        /* Cleanup: ScrollTriggers are killed when this context reverts */
        return function () {
            var bars = document.querySelectorAll('.scroll-progress');
            bars.forEach(function (node) { node.remove(); });
        };
    });
}

function refreshAnimations() {
    if (window.ScrollTrigger) {
        window.ScrollTrigger.refresh();
    }
}

/* ---------------- UI Helpers ---------------- */
function focusInputA() {
    var el = document.getElementById('text-a');
    if (el) el.focus();
}

function focusAndCompare() {
    focusInputA();
    runCompare();
}

function openUpload(side) {
    var input = document.getElementById('upload-' + side);
    if (input) input.click();
}

/* ---------------- Mode and View Switchers ---------------- */
function setMode(m) {
    diffMode = m;
    var lineBtn = document.getElementById('mode-line');
    var wordBtn = document.getElementById('mode-word');
    lineBtn.classList.toggle('active', m === 'line');
    lineBtn.setAttribute('aria-pressed', String(m === 'line'));
    wordBtn.classList.toggle('active', m === 'word');
    wordBtn.setAttribute('aria-pressed', String(m === 'word'));
    runCompare();
}

function setView(v) {
    viewMode = v;
    var splitBtn = document.getElementById('view-split');
    var unifiedBtn = document.getElementById('view-unified');
    splitBtn.classList.toggle('active', v === 'split');
    splitBtn.setAttribute('aria-pressed', String(v === 'split'));
    unifiedBtn.classList.toggle('active', v === 'unified');
    unifiedBtn.setAttribute('aria-pressed', String(v === 'unified'));
    runCompare();
}

/* ---------------- Clear and Swap ---------------- */
function clearBoth() {
    document.getElementById('text-a').value = '';
    document.getElementById('text-b').value = '';
    updateCount('a');
    updateCount('b');
    resetOutput();
    showToast(t('toast.cleared'));
}

function clearPane(id) {
    document.getElementById('text-' + id).value = '';
    updateCount(id);
    debouncedCompare();
}

function swapTexts() {
    var a = document.getElementById('text-a');
    var b = document.getElementById('text-b');
    var tmp = a.value;
    a.value = b.value;
    b.value = tmp;
    updateCount('a');
    updateCount('b');
    debouncedCompare();
    showToast(t('toast.swapped'));
}

/* ---------------- File Upload ---------------- */
function loadFile(input, side) {
    var file = input.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function (e) {
        document.getElementById('text-' + side).value = e.target.result;
        updateCount(side);
        debouncedCompare();
        showToast(t('toast.loaded', { name: file.name }));
    };
    reader.onerror = function () { showToast(t('toast.readFailed')); };
    reader.readAsText(file);
    input.value = '';
}

/* ---------------- Character Counter ---------------- */
function updateCount(side) {
    var ta = document.getElementById('text-' + side);
    var el = document.getElementById('count-' + side);
    if (ta && el) {
        el.textContent = t('pane.count', { count: window.i18n.formatNumber(ta.value.length) });
    }
}

/* ---------------- Debounced Compare ---------------- */
function debouncedCompare() {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(runCompare, 300);
}

/* ---------------- Main Comparison ---------------- */
function setCompareLoading(isLoading) {
    var btn = document.getElementById('btn-compare');
    if (!btn) return;
    btn.classList.toggle('is-loading', isLoading);
    btn.setAttribute('aria-busy', String(isLoading));
}

function runCompare() {
    if (typeof Diff === 'undefined') {
        showError(t('error.libraryMissing'));
        return;
    }

    var textA = document.getElementById('text-a').value;
    var textB = document.getElementById('text-b').value;

    if (!textA.trim() && !textB.trim()) {
        resetOutput();
        return;
    }

    var ignoreCase = document.getElementById('opt-ignore-case').checked;
    var ignoreWS = document.getElementById('opt-ignore-ws').checked;

    var a = textA;
    var b = textB;

    if (ignoreCase) { a = a.toLowerCase(); b = b.toLowerCase(); }
    if (ignoreWS) { a = normalizeWhitespace(a); b = normalizeWhitespace(b); }

    var parts;
    setCompareLoading(true);
    try {
        if (diffMode === 'line') {
            parts = Diff.diffLines(a, b, { ignoreWhitespace: ignoreWS });
        } else {
            parts = Diff.diffWords(a, b, { ignoreWhitespace: ignoreWS });
        }
    } catch (e) {
        showError(t('error.diff', { message: e.message }));
        setCompareLoading(false);
        return;
    }

    lastDiffResult = parts;

    if (viewMode === 'unified') {
        renderUnified(parts);
    } else {
        renderSplit(parts);
    }
    updateStats(parts);
    setCompareLoading(false);
    refreshAnimations();
}

/* ---------------- Utilities ---------------- */
function normalizeWhitespace(text) {
    return text.split('\n').map(function (line) {
        return line.trim().replace(/\s+/g, ' ');
    }).join('\n');
}

function placeholderMarkup() {
    return '<div class="diff-placeholder" id="diff-placeholder">' +
        '<svg class="icon icon-xl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true" focusable="false">' +
        '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>' +
        '<polyline points="14 2 14 8 20 8"/>' +
        '<line x1="16" y1="13" x2="8" y2="13"/>' +
        '<line x1="16" y1="17" x2="8" y2="17"/>' +
        '<polyline points="10 9 9 9 8 9"/>' +
        '</svg>' +
        '<p>' + t('diff.placeholder') + '</p>' +
        '</div>';
}

function resetOutput() {
    var out = document.getElementById('diff-output');
    out.innerHTML = placeholderMarkup();
    document.getElementById('diff-stats').style.display = 'none';
    lastStats = null;
    updateStatPills(0, 0);
    lastDiffResult = [];
}

function updateStatPills(removed, added) {
    document.getElementById('stat-del-val').textContent = t('stat.removed', { count: window.i18n.formatNumber(removed) });
    document.getElementById('stat-add-val').textContent = t('stat.added', { count: window.i18n.formatNumber(added) });
}

function updateStats(parts) {
    var removed = 0, added = 0, equal = 0;

    parts.forEach(function (p) {
        var count;
        if (diffMode === 'word') {
            count = p.value.trim() ? p.value.trim().split(/\s+/).length : 0;
        } else {
            var lines = p.value.split('\n');
            if (lines[lines.length - 1] === '') lines.pop();
            count = lines.length;
        }

        if (p.removed) removed += count;
        else if (p.added) added += count;
        else equal += count;
    });

    lastStats = { removed: removed, added: added, equal: equal };
    renderStats(lastStats);
}

function renderStats(stats) {
    var fmt = function (n) { return window.i18n.formatNumber(n); };
    document.getElementById('ds-removed').textContent = '− ' + fmt(stats.removed);
    document.getElementById('ds-added').textContent = '+ ' + fmt(stats.added);
    document.getElementById('ds-equal').textContent = '= ' + fmt(stats.equal);
    document.getElementById('diff-stats').style.display = 'flex';
    updateStatPills(stats.removed, stats.added);
}

function showError(msg) {
    var out = document.getElementById('diff-output');
    out.innerHTML = '<div class="diff-placeholder"><p class="diff-error">' + esc(msg) + '</p></div>';
}

function esc(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function splitLines(str) {
    var lines = str.split('\n');
    if (lines[lines.length - 1] === '') lines.pop();
    return lines;
}

/* ---------------- Unified View ---------------- */
function renderUnified(parts) {
    var out = document.getElementById('diff-output');

    if (diffMode === 'word') {
        var wordHtml = '<div class="word-diff-wrap">';
        parts.forEach(function (p) {
            var e = esc(p.value);
            if (p.removed) wordHtml += '<span class="word-del">' + e + '</span>';
            else if (p.added) wordHtml += '<span class="word-add">' + e + '</span>';
            else wordHtml += '<span>' + e + '</span>';
        });
        wordHtml += '</div>';
        out.innerHTML = wordHtml;
        return;
    }

    var html = '<table class="unified-table">';
    var lineOld = 1, lineNew = 1;

    parts.forEach(function (p) {
        var lines = splitLines(p.value);
        lines.forEach(function (line) {
            if (p.removed) {
                html += '<tr class="row-del">' +
                    '<td class="gutter"></td>' +
                    '<td class="line-num">' + lineOld++ + '</td>' +
                    '<td class="line-num empty">·</td>' +
                    '<td class="sign-col">−</td>' +
                    '<td class="line-content">' + (esc(line) || '&nbsp;') + '</td>' +
                    '</tr>';
            } else if (p.added) {
                html += '<tr class="row-add">' +
                    '<td class="gutter"></td>' +
                    '<td class="line-num empty">·</td>' +
                    '<td class="line-num">' + lineNew++ + '</td>' +
                    '<td class="sign-col">+</td>' +
                    '<td class="line-content">' + (esc(line) || '&nbsp;') + '</td>' +
                    '</tr>';
            } else {
                html += '<tr class="row-neu">' +
                    '<td class="gutter"></td>' +
                    '<td class="line-num">' + lineOld++ + '</td>' +
                    '<td class="line-num">' + lineNew++ + '</td>' +
                    '<td class="sign-col">·</td>' +
                    '<td class="line-content">' + (esc(line) || '&nbsp;') + '</td>' +
                    '</tr>';
            }
        });
    });

    html += '</table>';
    out.innerHTML = html;
}

/* ---------------- Split View ---------------- */
var CHECK_ICON = '<svg class="icon" style="width:11px;height:11px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true" focusable="false"><polyline points="20 6 9 17 4 12"/></svg>';
var CROSS_ICON = '<svg class="icon" style="width:11px;height:11px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true" focusable="false"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';

function renderSplit(parts) {
    var out = document.getElementById('diff-output');

    if (diffMode === 'word') {
        var leftHtml = '', rightHtml = '';
        parts.forEach(function (p) {
            var e = esc(p.value);
            if (p.removed) leftHtml += '<span class="word-del">' + e + '</span>';
            else if (p.added) rightHtml += '<span class="word-add">' + e + '</span>';
            else {
                leftHtml += '<span>' + e + '</span>';
                rightHtml += '<span>' + e + '</span>';
            }
        });

        var wrap = function (content, side) {
            return '<div class="split-col" id="split-' + side + '">' +
                '<div class="split-col-header ' + side + '">' +
                (side === 'left'
                    ? CROSS_ICON + ' ' + esc(t('diff.columnOriginal'))
                    : CHECK_ICON + ' ' + esc(t('diff.columnChanged'))) +
                '</div>' +
                '<div class="word-diff-wrap">' + (content || '&nbsp;') + '</div>' +
                '</div>';
        };

        out.innerHTML = '<div class="split-wrapper">' + wrap(leftHtml, 'left') + wrap(rightHtml, 'right') + '</div>';
        return;
    }

    var leftRows = [], rightRows = [];
    var i = 0;

    while (i < parts.length) {
        var p = parts[i];

        if (!p.removed && !p.added) {
            splitLines(p.value).forEach(function (l) {
                leftRows.push({ type: 'neu', value: l });
                rightRows.push({ type: 'neu', value: l });
            });
            i++;
        } else if (p.removed && parts[i + 1] && parts[i + 1].added) {
            var removedLines = splitLines(p.value);
            var addedLines = splitLines(parts[i + 1].value);
            var maxLen = Math.max(removedLines.length, addedLines.length);
            for (var j = 0; j < maxLen; j++) {
                leftRows.push({ type: j < removedLines.length ? 'del' : 'empty', value: removedLines[j] || '' });
                rightRows.push({ type: j < addedLines.length ? 'add' : 'empty', value: addedLines[j] || '' });
            }
            i += 2;
        } else if (p.removed) {
            splitLines(p.value).forEach(function (l) {
                leftRows.push({ type: 'del', value: l });
                rightRows.push({ type: 'empty', value: '' });
            });
            i++;
        } else if (p.added) {
            splitLines(p.value).forEach(function (l) {
                leftRows.push({ type: 'empty', value: '' });
                rightRows.push({ type: 'add', value: l });
            });
            i++;
        } else {
            i++;
        }
    }

    var buildTable = function (rows) {
        var lineNum = 1;
        var tbl = '<table class="split-table">';
        rows.forEach(function (row) {
            if (row.type === 'empty') {
                tbl += '<tr class="empty-row">' +
                    '<td class="gutter"></td>' +
                    '<td class="line-num empty">·</td>' +
                    '<td class="sign-col empty">·</td>' +
                    '<td class="line-content">&nbsp;</td>' +
                    '</tr>';
            } else if (row.type === 'del') {
                tbl += '<tr class="row-del">' +
                    '<td class="gutter"></td>' +
                    '<td class="line-num">' + lineNum++ + '</td>' +
                    '<td class="sign-col">−</td>' +
                    '<td class="line-content">' + (esc(row.value) || '&nbsp;') + '</td>' +
                    '</tr>';
            } else if (row.type === 'add') {
                tbl += '<tr class="row-add">' +
                    '<td class="gutter"></td>' +
                    '<td class="line-num">' + lineNum++ + '</td>' +
                    '<td class="sign-col">+</td>' +
                    '<td class="line-content">' + (esc(row.value) || '&nbsp;') + '</td>' +
                    '</tr>';
            } else {
                tbl += '<tr class="row-neu">' +
                    '<td class="gutter"></td>' +
                    '<td class="line-num">' + lineNum++ + '</td>' +
                    '<td class="sign-col">·</td>' +
                    '<td class="line-content">' + (esc(row.value) || '&nbsp;') + '</td>' +
                    '</tr>';
            }
        });
        tbl += '</table>';
        return tbl;
    };

    var html = '<div class="split-wrapper">' +
        '<div class="split-col" id="split-left">' +
        '<div class="split-col-header left">' + CROSS_ICON + esc(t('diff.columnOriginal')) + '</div>' +
        buildTable(leftRows) +
        '</div>' +
        '<div class="split-col" id="split-right">' +
        '<div class="split-col-header right">' + CHECK_ICON + esc(t('diff.columnChanged')) +
        '<span class="sync-badge">' + esc(t('diff.sync')) + '</span>' +
        '</div>' +
        buildTable(rightRows) +
        '</div>' +
        '</div>';

    out.innerHTML = html;
    bindSplitScroll();
}

/* Sync scroll between columns (desktop only) */
function bindSplitScroll() {
    if (splitScrollCleanup) {
        splitScrollCleanup();
        splitScrollCleanup = null;
    }

    var left = document.getElementById('split-left');
    var right = document.getElementById('split-right');
    if (!left || !right || window.innerWidth <= 820) return;

    var syncing = false;

    function syncScroll(src, dst) {
        if (syncing) return;
        syncing = true;
        dst.scrollTop = src.scrollTop;
        dst.scrollLeft = src.scrollLeft;
        syncing = false;
    }

    var onLeft = function () { syncScroll(left, right); };
    var onRight = function () { syncScroll(right, left); };

    left.addEventListener('scroll', onLeft, { passive: true });
    right.addEventListener('scroll', onRight, { passive: true });

    splitScrollCleanup = function () {
        left.removeEventListener('scroll', onLeft);
        right.removeEventListener('scroll', onRight);
    };
}

/* ---------------- Copy and Export ---------------- */
function diffToText() {
    return lastDiffResult.map(function (p) {
        var lines = splitLines(p.value);
        if (p.removed) return lines.map(function (l) { return '- ' + l; }).join('\n');
        if (p.added) return lines.map(function (l) { return '+ ' + l; }).join('\n');
        return lines.map(function (l) { return '  ' + l; }).join('\n');
    }).join('\n');
}

function copyDiff() {
    if (!lastDiffResult.length) { showToast(t('toast.copyEmpty')); return; }
    var text = diffToText();

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text)
            .then(function () { showToast(t('toast.diffCopied')); })
            .catch(function () { fallbackCopy(text); });
    } else {
        fallbackCopy(text);
    }
}

function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
        document.execCommand('copy');
        showToast(t('toast.diffCopied'));
    } catch (e) {
        showToast(t('toast.copyFailed'));
    }
    document.body.removeChild(ta);
}

function downloadDiff() {
    if (!lastDiffResult.length) { showToast(t('toast.exportEmpty')); return; }
    var text = diffToText();
    var blob = new Blob([text], { type: 'text/plain' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'raia-delta-diff.diff';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(t('toast.exported'));
}

/* ---------------- Toast ---------------- */
function showToast(msg, duration) {
    duration = duration || 2500;
    var toast = document.getElementById('toast');
    var msgEl = document.getElementById('toast-msg');
    if (!toast || !msgEl) return;

    msgEl.textContent = msg;
    toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.add('hidden'); }, duration);
}

/* ---------------- Keyboard Shortcuts ---------------- */
document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        runCompare();
    }
});
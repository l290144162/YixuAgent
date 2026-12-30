/* Console version badge and the footer menu behind it.
   Split out of console.js. These are classic scripts sharing one global
   scope; see channel/web/README.md before changing the load order. */

// =====================================================================
// Version — fetched from backend (single source: /VERSION file)
// =====================================================================
let APP_VERSION = '';

const GITHUB_RELEASES_URL = 'https://github.com/zhayujie/CowAgent/releases';

function toggleUpdateMenu(event) {
    if (event) event.stopPropagation();
    const menu = document.getElementById('update-menu');
    const btn = document.getElementById('sidebar-version');
    if (!menu) return;
    const willOpen = menu.classList.contains('hidden');
    if (willOpen) {
        menu.classList.remove('hidden');
        if (btn) btn.setAttribute('aria-expanded', 'true');
        setTimeout(() => document.addEventListener('click', _closeUpdateMenuOnOutside), 0);
    } else {
        closeUpdateMenu();
    }
}

function closeUpdateMenu() {
    const menu = document.getElementById('update-menu');
    const btn = document.getElementById('sidebar-version');
    if (menu) menu.classList.add('hidden');
    if (btn) btn.setAttribute('aria-expanded', 'false');
    if (typeof closeColorThemeMenu === 'function') closeColorThemeMenu();
    document.removeEventListener('click', _closeUpdateMenuOnOutside);
}

function _closeUpdateMenuOnOutside(event) {
    const menu = document.getElementById('update-menu');
    const btn = document.getElementById('sidebar-version');
    // The theme list flies out of this menu but lives outside it. Picking a
    // theme re-renders the list, so test the dispatch path, not the live DOM.
    const themes = document.getElementById('color-theme-menu');
    if (!menu) return;
    if (menu.contains(event.target) || (btn && btn.contains(event.target))) return;
    if (themes && event.composedPath().includes(themes)) return;
    closeUpdateMenu();
}

// Set the sidebar version text ("v2.2.0"). The kebab lives in the button
// markup so this only touches the label span.
function _setSidebarVersionLabel(text) {
    const label = document.getElementById('sidebar-version-label');
    if (label) label.textContent = text || '';
}

// Footer "more" menu: close it, then open the shared menu editor.
function openMenuEditorFromFooter() {
    closeUpdateMenu();
    if (typeof menuEditorOpen === 'function') menuEditorOpen();
}

// "版本说明": open the GitHub releases page (keeps the old click-through behaviour).
function openReleaseNotes() {
    window.open(GITHUB_RELEASES_URL, '_blank', 'noopener,noreferrer');
    closeUpdateMenu();
}

/**
 * Touré Apple Store — Composants partagés
 * Navbar + Footer dynamiques + Menu mobile
 */

// ─── HTML Escape (anti-XSS) ─────────────────────
function escapeHTML(str) {
    if (typeof str !== 'string') return str;
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

// Exposer globalement
window.escapeHTML = escapeHTML;

// ─── NAVBAR ──────────────────────────────────────
function renderNavbar(activePage) {
    const navEl = document.getElementById('main-nav');
    if (!navEl) return;

    const pages = [
        { id: 'accueil', label: 'Accueil', href: 'index.html' },
        { id: 'boutique', label: 'Boutique', href: 'boutique.html' },
        { id: 'apropos', label: 'À propos', href: 'apropos.html' },
        { id: 'contact', label: 'Contact', href: 'contact.html' },
    ];

    const linksHTML = pages.map(p => {
        const activeClass = p.id === activePage ? ' navbar__link--active' : '';
        return `<a href="${p.href}" class="navbar__link${activeClass}">${p.label}</a>`;
    }).join('');

    navEl.innerHTML = `
        <div class="navbar__inner">
            <a href="index.html" class="navbar__brand" aria-label="Touré Apple Store — Accueil">
                <img src="assets/images/logo.png" alt="Touré Apple Store" class="navbar__logo">
                <div>
                    <span class="navbar__title">Touré</span>
                    <span class="navbar__title-accent">Apple Store</span>
                </div>
            </a>

            <nav class="navbar__links" aria-label="Navigation principale">
                ${linksHTML}
            </nav>

            <div class="navbar__actions">
                <div class="navbar__search">
                    <input type="text" id="nav-search"
                           class="navbar__search-input"
                           placeholder="Rechercher un produit..."
                           aria-label="Rechercher un produit">
                    <svg class="navbar__search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 01-14 0 7 7 0 0114 0z"/>
                    </svg>
                </div>

                <a href="panier.html" class="navbar__cart-btn" aria-label="Mon panier">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                    </svg>
                    <span id="cart-count" class="navbar__cart-count" aria-live="polite">0</span>
                </a>

                <button id="mobile-menu-btn" class="navbar__mobile-btn" aria-label="Ouvrir le menu" aria-expanded="false">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
                    </svg>
                </button>
            </div>
        </div>
    `;

    // Nav search — redirect to boutique
    const navSearch = document.getElementById('nav-search');
    if (navSearch) {
        navSearch.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && this.value.trim() !== '') {
                window.location.href = 'boutique.html?search=' + encodeURIComponent(this.value.trim());
            }
        });
    }

    // Mobile menu
    const mobileBtn = document.getElementById('mobile-menu-btn');
    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => openMobileMenu(activePage));
    }
}

function openMobileMenu(activePage) {
    const pages = [
        { id: 'accueil', label: 'Accueil', href: 'index.html' },
        { id: 'boutique', label: 'Boutique', href: 'boutique.html' },
        { id: 'apropos', label: 'À propos', href: 'apropos.html' },
        { id: 'contact', label: 'Contact', href: 'contact.html' },
    ];

    const cartCount = (typeof cart !== 'undefined' && cart) ? cart.reduce((s, i) => s + (i.qty || 1), 0) : 0;

    const menu = document.createElement('div');
    menu.className = 'mobile-menu';
    menu.setAttribute('role', 'dialog');
    menu.setAttribute('aria-modal', 'true');
    menu.setAttribute('aria-label', 'Menu de navigation');

    menu.innerHTML = `
        <div class="mobile-menu__header">
            <div class="mobile-menu__brand">
                <img src="assets/images/logo.png" alt="">
                <span>Touré Apple Store</span>
            </div>
            <button class="mobile-menu__close" aria-label="Fermer le menu">&times;</button>
        </div>
        <!-- Barre de recherche mobile -->
        <div class="mobile-menu__search" style="margin-bottom: var(--space-6);">
            <div class="search-box">
                <input type="text" id="mobile-search" class="search-box__input" style="background:var(--slate-900); padding:10px 16px 10px 40px;" placeholder="Rechercher un produit..." aria-label="Rechercher un produit">
                <svg class="search-box__icon" style="left:14px;" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 01-14 0 7 7 0 0114 0z"/>
                </svg>
            </div>
        </div>
        <nav class="mobile-menu__nav" aria-label="Navigation mobile">
            ${pages.map(p => `<a href="${p.href}">${p.label}</a>`).join('')}
            <a href="panier.html">Mon panier <span class="mobile-menu__cart-badge">${cartCount}</span></a>
        </nav>
        <div class="mobile-menu__footer">
            <a href="https://wa.me/22966982856" target="_blank" rel="noopener noreferrer"
               class="btn btn--whatsapp btn--full">Discuter sur WhatsApp</a>
        </div>
    `;

    document.body.appendChild(menu);

    // Écouteur recherche mobile
    const mobileSearch = menu.querySelector('#mobile-search');
    if (mobileSearch) {
        mobileSearch.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && this.value.trim() !== '') {
                window.location.href = 'boutique.html?search=' + encodeURIComponent(this.value.trim());
            }
        });
    }

    // Focus trap
    const closeBtn = menu.querySelector('.mobile-menu__close');
    closeBtn.focus();
    closeBtn.addEventListener('click', () => menu.remove());

    // Close on escape
    const escHandler = (e) => {
        if (e.key === 'Escape') {
            menu.remove();
            document.removeEventListener('keydown', escHandler);
        }
    };
    document.addEventListener('keydown', escHandler);

    // Close on overlay click
    menu.addEventListener('click', (e) => {
        if (e.target === menu) menu.remove();
    });
}

// ─── FOOTER ──────────────────────────────────────
function renderFooter(type) {
    const footerEl = document.getElementById('main-footer');
    if (!footerEl) return;

    if (type === 'minimal') {
        footerEl.className = 'footer--minimal';
        footerEl.setAttribute('role', 'contentinfo');
        footerEl.innerHTML = `© 2026 Touré Apple Store — Cotonou, Bénin • Livraison nationale`;
        return;
    }

    footerEl.className = 'footer';
    footerEl.setAttribute('role', 'contentinfo');
    footerEl.innerHTML = `
        <div class="footer__inner">
            <div class="footer__grid">
                <div>
                    <div class="footer__brand">
                        <img src="assets/images/logo.png" alt="Touré Apple Store">
                        <span class="footer__brand-name">Touré Apple Store</span>
                    </div>
                    <p class="footer__desc">Votre partenaire de confiance pour les meilleurs smartphones, MacBook et consoles au Bénin depuis plusieurs années.</p>
                </div>

                <div>
                    <div class="footer__col-title">BOUTIQUE</div>
                    <nav class="footer__links" aria-label="Liens boutique">
                        <a href="boutique.html">Tous les produits</a>
                        <a href="boutique.html?category=Smartphone">Smartphones</a>
                        <a href="boutique.html?category=Ordinateur">MacBook</a>
                        <a href="boutique.html?category=Console">PlayStation</a>
                    </nav>
                </div>

                <div>
                    <div class="footer__col-title">CONTACTEZ-NOUS</div>
                    <div class="footer__links">
                        <a href="https://wa.me/22966982856" target="_blank" rel="noopener noreferrer" class="footer__contact-link">
                            <span>WhatsApp :</span> <span>+229 66 98 28 56</span>
                        </a>
                        <span>Cotonou, Bénin</span>
                        <span>Lun - Dim : 08:00 - 22:00</span>
                    </div>
                </div>
            </div>

            <div class="footer__bottom">
                <div>© 2026 Touré Apple Store. Tous droits réservés.</div>
                <div>Produits authentiques • Garantie officielle • Livraison nationale</div>
            </div>
        </div>
    `;
}

// Exposer globalement
window.renderNavbar = renderNavbar;
window.renderFooter = renderFooter;

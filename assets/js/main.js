/**
 * Touré Apple Store — Scripts principaux partagés
 * Panier, navigation, utilitaires
 */

let cart = JSON.parse(localStorage.getItem('toure_cart')) || [];

// Sauvegarder le panier
function saveCart() {
    localStorage.setItem('toure_cart', JSON.stringify(cart));
}

// Mettre à jour le compteur du panier dans la navbar
function updateCartCount() {
    const countElements = document.querySelectorAll('#cart-count, #mobile-cart-count');
    const totalItems = cart.reduce((sum, item) => sum + (item.qty || 1), 0);

    countElements.forEach(el => {
        if (el) {
            el.textContent = totalItems;
            el.style.display = totalItems > 0 ? 'flex' : 'none';
        }
    });
}

// Ajouter un produit au panier
function addToCart(productId, qty, condition) {
    if (typeof qty === 'undefined') qty = 1;
    if (typeof condition === 'undefined') condition = 'Neuf';
    const existing = cart.findIndex(item => item.id === productId && (item.condition || 'Neuf') === condition);

    if (existing !== -1) {
        cart[existing].qty = (cart[existing].qty || 1) + qty;
    } else {
        cart.push({ id: productId, qty: qty, condition: condition });
    }

    saveCart();
    updateCartCount();

    // Notification toast
    showToast('Produit ajouté au panier (' + condition + ')', 'success');
}

// Supprimer du panier
function removeFromCart(productId, condition) {
    if (typeof condition === 'undefined') condition = 'Neuf';
    cart = cart.filter(item => !(item.id === productId && (item.condition || 'Neuf') === condition));
    saveCart();
    updateCartCount();
}

// Mettre à jour la quantité
function updateCartQty(productId, newQty, condition) {
    if (typeof condition === 'undefined') condition = 'Neuf';
    const parsed = parseInt(newQty);
    if (isNaN(parsed) || parsed < 1) {
        // Si quantité descend à 0 ou invalide, supprimer l'article
        removeFromCart(productId, condition);
        return;
    }
    const item = cart.find(i => i.id === productId && (i.condition || 'Neuf') === condition);
    if (item) {
        item.qty = parsed;
        saveCart();
    }
}

// Vider le panier
function clearCart() {
    cart = [];
    saveCart();
    updateCartCount();
}

// Mettre à jour l'état d'un article dans le panier (avec fusion si déjà existant)
function updateCartCondition(productId, oldCondition, newCondition) {
    if (oldCondition === newCondition) return;
    const oldIndex = cart.findIndex(item => item.id === productId && (item.condition || 'Neuf') === oldCondition);
    if (oldIndex === -1) return;
    
    const qty = cart[oldIndex].qty || 1;
    cart.splice(oldIndex, 1);

    const existingIndex = cart.findIndex(item => item.id === productId && (item.condition || 'Neuf') === newCondition);
    if (existingIndex !== -1) {
        cart[existingIndex].qty = (cart[existingIndex].qty || 1) + qty;
    } else {
        cart.push({ id: productId, qty: qty, condition: newCondition });
    }
    
    saveCart();
    updateCartCount();
    showToast('État mis à jour : ' + newCondition, 'success');
}

// Toast notification
function showToast(message, type) {
    if (!type) type = 'success';
    const toast = document.createElement('div');
    toast.className = 'toast toast--' + type;
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.innerHTML = '<span>' + escapeHTML(message) + '</span>';
    document.body.appendChild(toast);

    setTimeout(function() {
        toast.style.transition = 'all 0.3s ease';
        toast.style.opacity = '0';
        setTimeout(function() { toast.remove(); }, 300);
    }, 2800);
}

// Initialiser le compteur au chargement (sans écraser d'autres handlers)
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
});

// Exposer les fonctions globalement
window.cart = cart;
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateCartQty = updateCartQty;
window.updateCartCondition = updateCartCondition;
window.clearCart = clearCart;
window.updateCartCount = updateCartCount;
window.showToast = showToast;

// ─── SANS OUVRIR DE NOUVELLE PAGE : MODAL DÉTAILS PRODUIT ───
function openProductModal(productId) {
    const product = getProductById(productId);
    if (!product) return;

    // Supprimer les anciens overlays si existants
    const existing = document.querySelector('.modal-overlay');
    if (existing) existing.remove();

    const escHTML = window.escapeHTML || (str => str);

    const specsHTML = product.specs.map(spec => 
        `<div class="spec-item">
            <div class="spec-item__dot"></div>
            <div>${escHTML(spec)}</div>
        </div>`
    ).join('');

    const popularBadge = product.popular
        ? `<div class="product-detail__popular-badge">Best-seller</div>`
        : '';

    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-card">
            <button class="modal-close" onclick="closeProductModal()">&times;</button>
            
            <div class="product-detail__grid">
                <!-- Galerie Image -->
                <div>
                    <div class="product-detail__gallery">
                        <img id="modal-main-image" src="${escHTML(product.image)}" alt="${escHTML(product.name)}" 
                             class="product-detail__main-image" onerror="handleImageError(this)">
                    </div>
                </div>

                <!-- Infos Produit -->
                <div class="product-detail__info">
                    <div class="product-detail__breadcrumb">${escHTML(product.brand)} • ${escHTML(product.category)}</div>
                    <h2 class="product-detail__name" style="font-size:1.875rem;margin-top:12px;">${escHTML(product.name)}</h2>
                    ${popularBadge ? `<div class="product-detail__meta">${popularBadge}</div>` : ''}

                    <div class="product-detail__pricing">
                        <div class="product-detail__pricing-label">PRIX</div>
                        <div class="product-detail__pricing-value">Sur demande</div>
                        <div class="product-detail__pricing-note">Contactez-nous pour un devis personnalisé</div>
                    </div>

                    <!-- État du produit (Avisé par l'utilisateur) -->
                    <div class="product-detail__condition" style="margin-bottom:var(--space-6);">
                        <div class="form-group">
                            <label style="font-size:0.75rem;font-weight:600;letter-spacing:0.1em;color:var(--text-secondary);margin-bottom:6px;display:block;">ÉTAT SOUHAITÉ</label>
                            <div class="condition-selector">
                                <label>
                                    <input type="radio" name="modal-product-condition" value="Neuf" checked onchange="updateModalWhatsAppLink('${product.id}')">
                                    <span>Neuf</span>
                                </label>
                                <label>
                                    <input type="radio" name="modal-product-condition" value="Occasion" onchange="updateModalWhatsAppLink('${product.id}')">
                                    <span>Occasion</span>
                                </label>
                            </div>
                        </div>
                    </div>

                    <div class="product-detail__cta-group">
                        <a id="modal-wa-discuss-btn" href="${getWhatsAppLink(product.name, 'État souhaité : Neuf')}" target="_blank" rel="noopener noreferrer" 
                           class="btn btn--whatsapp btn--full btn--lg">Discuter du prix sur WhatsApp</a>
                        <button class="btn btn--emerald-outline btn--full" onclick="handleModalAddToCart('${product.id}')">
                            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M12 4v16m8-8H4"/></svg>
                             Ajouter à ma sélection
                        </button>
                    </div>
                </div>
            </div>

            <!-- Description & Specs -->
            <div class="product-detail__grid" style="margin-top:var(--space-6);">
                <div class="product-detail__description">
                    <h3 class="product-detail__section-title">Description du produit</h3>
                    <p class="product-detail__text">${escHTML(product.longDescription || product.description)}</p>
                </div>
                <div>
                    <!-- Avis Clients -->
                    <div class="related-card" style="margin-bottom: var(--space-4);padding: 20px;">
                        <div class="related-card__title">Avis clients</div>
                        <div id="modal-reviews-list" style="display:flex; flex-direction:column; gap:var(--space-3); max-height: 200px; overflow-y: auto; margin-bottom: var(--space-4);">
                            <!-- Rempli en JS -->
                        </div>
                    </div>
                    
                    <!-- Formulaire d'avis -->
                    <div class="related-card" style="padding: 20px;">
                        <div class="related-card__title">Laisser un avis</div>
                        <form id="modal-review-form" onsubmit="handleModalReviewSubmit(event, '${product.id}')" class="contact-form" style="gap:var(--space-3);">
                            <div class="form-group">
                                <input type="text" id="modal-review-author" required class="form-input" style="padding:8px 12px;font-size:0.85rem;" placeholder="Votre nom (Ex: Jean D.)" aria-label="Votre nom">
                            </div>
                            <div class="form-group">
                                <select id="modal-review-rating" required class="form-input" style="background:var(--slate-900); padding:8px 12px;font-size:0.85rem;" aria-label="Note">
                                    <option value="5">★★★★★ (5/5)</option>
                                    <option value="4">★★★★☆ (4/5)</option>
                                    <option value="3">★★★☆☆ (3/5)</option>
                                    <option value="2">★★☆☆☆ (2/5)</option>
                                    <option value="1">★☆☆☆☆ (1/5)</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <textarea id="modal-review-comment" required rows="2" class="form-input" style="padding:8px 12px;font-size:0.85rem;" placeholder="Votre commentaire..." aria-label="Votre commentaire"></textarea>
                            </div>
                            <button type="submit" class="btn btn--primary btn--full" style="padding:8px 0; font-size:0.85rem;border-radius:var(--radius-lg);">Publier l'avis</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    renderModalReviews(productId);

    // Escape listener
    document.addEventListener('keydown', handleModalKeyDown);
    
    // Click outside to close
    modal.addEventListener('click', function(e) {
        if (e.target === modal) closeProductModal();
    });
}

function closeProductModal() {
    const modal = document.querySelector('.modal-overlay');
    if (modal) {
        modal.remove();
        document.removeEventListener('keydown', handleModalKeyDown);
    }
}

function handleModalKeyDown(e) {
    if (e.key === 'Escape') closeProductModal();
}

function updateModalWhatsAppLink(productId) {
    const product = getProductById(productId);
    if (!product) return;
    const condition = document.querySelector('input[name="modal-product-condition"]:checked').value;
    const waBtn = document.getElementById('modal-wa-discuss-btn');
    if (waBtn) {
        waBtn.href = getWhatsAppLink(product.name, "État souhaité : " + condition);
    }
}

function handleModalAddToCart(productId) {
    const condition = document.querySelector('input[name="modal-product-condition"]:checked').value;
    addToCart(productId, 1, condition);
}

function renderModalReviews(productId) {
    const listContainer = document.getElementById('modal-reviews-list');
    if (!listContainer) return;

    const escHTML = window.escapeHTML || (str => str);
    const staticReviews = (window.productReviews && window.productReviews[productId]) || [];
    const localReviews = JSON.parse(localStorage.getItem('toure_reviews_' + productId)) || [];
    const allReviews = staticReviews.concat(localReviews);

    if (allReviews.length === 0) {
        listContainer.innerHTML = '<p style="color:var(--text-secondary); font-size:0.85rem;">Aucun avis pour le moment. Soyez le premier !</p>';
        return;
    }

    listContainer.innerHTML = allReviews.map(r => {
        const stars = '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating);
        return `<div style="background:var(--slate-950); border:1px solid var(--border-color); padding:var(--space-3); border-radius:var(--radius-lg); margin-bottom:var(--space-2);">
            <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.8rem;">
                <div style="font-weight:600; color:var(--white);">${escHTML(r.author)}</div>
                <div style="color:var(--emerald-400); font-family:monospace;">${stars}</div>
            </div>
            <div style="font-size:0.65rem; color:var(--text-muted); margin-top:2px;">${escHTML(r.date)}</div>
            <p style="color:var(--slate-300); margin-top:var(--space-2); font-size:0.75rem; line-height:1.4;">${escHTML(r.comment)}</p>
        </div>`;
    }).join('');
}

function handleModalReviewSubmit(e, productId) {
    e.preventDefault();
    const author = document.getElementById('modal-review-author').value.trim();
    const rating = parseInt(document.getElementById('modal-review-rating').value);
    const comment = document.getElementById('modal-review-comment').value.trim();

    if (!author || !comment) return;

    const newReview = {
        author: author,
        rating: rating,
        comment: comment,
        date: new Date().toISOString().split('T')[0]
    };

    const localReviews = JSON.parse(localStorage.getItem('toure_reviews_' + productId)) || [];
    localReviews.push(newReview);
    localStorage.setItem('toure_reviews_' + productId, JSON.stringify(localReviews));

    showToast("Votre avis a été publié !", "success");
    e.target.reset();
    renderModalReviews(productId);
}

window.openProductModal = openProductModal;
window.closeProductModal = closeProductModal;
window.updateModalWhatsAppLink = updateModalWhatsAppLink;
window.handleModalAddToCart = handleModalAddToCart;
window.handleModalReviewSubmit = handleModalReviewSubmit;
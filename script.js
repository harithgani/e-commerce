/* =====================================================
   LUMIÈRE JEWELS – script.js
   Vanilla JavaScript – No dependencies required
   ===================================================== */

'use strict';

/* ─────────────────────────────────────────
   PRODUCT DATA
───────────────────────────────────────── */
const products = [
  {
    id: 1,
    name: 'Eternal Diamond Ring',
    category: 'rings',
    price: 1299,
    originalPrice: 1599,
    rating: 4.9,
    reviewCount: 214,
    image: 'images/ring_diamond.png',
    badge: 'Bestseller',
    description: 'A timeless solitaire diamond ring in 18K white gold.',
  },
  {
    id: 2,
    name: 'Emerald Cascade Necklace',
    category: 'necklaces',
    price: 899,
    originalPrice: 1099,
    rating: 4.8,
    reviewCount: 173,
    image: 'images/necklace_emerald.png',
    badge: 'New',
    description: 'A luxurious emerald pendant on a 22K gold chain.',
  },
  {
    id: 3,
    name: 'Imperial Gold Bracelet',
    category: 'bracelets',
    price: 749,
    originalPrice: 899,
    rating: 4.7,
    reviewCount: 98,
    image: 'images/bracelet_gold.png',
    badge: 'Sale',
    description: 'An opulent gold bangle adorned with brilliant diamond accents.',
  },
  {
    id: 4,
    name: 'Pearl Drop Earrings',
    category: 'earrings',
    price: 549,
    originalPrice: 699,
    rating: 4.8,
    reviewCount: 142,
    image: 'images/earrings_pearl.png',
    badge: 'Popular',
    description: 'Freshwater pearl drops set in delicate 18K gold settings.',
  },
  {
    id: 5,
    name: 'Ruby Heart Necklace',
    category: 'necklaces',
    price: 1099,
    originalPrice: 1399,
    rating: 5.0,
    reviewCount: 89,
    image: 'images/necklace_ruby.png',
    badge: 'Limited',
    description: 'A passionate ruby heart pendant in 22K yellow gold.',
  },
  {
    id: 6,
    name: 'Rose Gold Twist Ring',
    category: 'rings',
    price: 699,
    originalPrice: 849,
    rating: 4.6,
    reviewCount: 76,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500&auto=format',
    badge: 'New',
    description: 'A modern twist band in 14K rose gold with pavé diamonds.',
  },
  {
    id: 7,
    name: 'Sapphire Constellation Bracelet',
    category: 'bracelets',
    price: 849,
    originalPrice: 999,
    rating: 4.7,
    reviewCount: 61,
    image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=500&auto=format',
    badge: null,
    description: 'Sapphire and diamond constellation pattern on a gold chain bracelet.',
  },
  {
    id: 8,
    name: 'Vintage Chandelier Earrings',
    category: 'earrings',
    price: 679,
    originalPrice: 799,
    rating: 4.9,
    reviewCount: 118,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&auto=format',
    badge: 'Sale',
    description: 'Art-deco inspired chandelier earrings with intricate gold filigree.',
  },
];

/* ─────────────────────────────────────────
   STATE
───────────────────────────────────────── */
let cart = JSON.parse(localStorage.getItem('lumiere_cart')) || [];
let activeFilter = 'all';
let searchQuery   = '';
let isDarkMode    = localStorage.getItem('lumiere_dark') === 'true';

/* ─────────────────────────────────────────
   DOM ELEMENT CACHE
───────────────────────────────────────── */
const $  = (sel)    => document.querySelector(sel);
const $$ = (sel)    => document.querySelectorAll(sel);

const loader          = $('#loader');
const navbar          = $('#navbar');
const hamburgerBtn    = $('#hamburger-btn');
const navLinks        = $('#nav-links');
const cartToggleBtn   = $('#cart-toggle-btn');
const cartSidebar     = $('#cart-sidebar');
const cartOverlay     = $('#cart-overlay');
const cartCloseBtn    = $('#cart-close-btn');
const cartBody        = $('#cart-body');
const cartCount       = $('#cart-count');
const cartTotal       = $('#cart-total');
const cartFooter      = $('#cart-footer');
const checkoutBtn     = $('#checkout-btn');
const continueBtn     = $('#continue-shopping-btn');
const productGrid     = $('#product-grid');
const filterBar       = $('#filter-bar');
const noResults       = $('#no-results');
const searchToggleBtn = $('#search-toggle-btn');
const searchBar       = $('#search-bar');
const searchInput     = $('#search-input');
const searchCloseBtn  = $('#search-close-btn');
const darkModeBtn     = $('#dark-mode-btn');
const contactForm     = $('#contact-form');
const newsletterForm  = $('#newsletter-form');
const backToTopBtn    = $('#back-to-top-btn');
const toast           = $('#toast');

/* ─────────────────────────────────────────
   LOADER
───────────────────────────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => loader.classList.add('fade-out'), 800);
});

/* ─────────────────────────────────────────
   DARK MODE
───────────────────────────────────────── */
function applyDarkMode() {
  document.body.classList.toggle('dark-mode', isDarkMode);
  darkModeBtn.innerHTML = isDarkMode
    ? '<i class="fas fa-sun"></i>'
    : '<i class="fas fa-moon"></i>';
}

darkModeBtn.addEventListener('click', () => {
  isDarkMode = !isDarkMode;
  localStorage.setItem('lumiere_dark', isDarkMode);
  applyDarkMode();
});

applyDarkMode(); // apply on init

/* ─────────────────────────────────────────
   NAVBAR: scroll + hamburger
───────────────────────────────────────── */
window.addEventListener('scroll', () => {
  // scrolled class
  navbar.classList.toggle('scrolled', window.scrollY > 50);

  // back-to-top button
  backToTopBtn.classList.toggle('visible', window.scrollY > 400);

  // active nav link
  updateActiveLink();
});

function updateActiveLink() {
  const sections = ['home', 'shop', 'about', 'contact'];
  let current = '';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 120) current = id;
  });
  $$('.nav-link').forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}

hamburgerBtn.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburgerBtn.classList.toggle('active', isOpen);
  hamburgerBtn.setAttribute('aria-expanded', isOpen);
});

// Close hamburger when link clicked
navLinks.addEventListener('click', e => {
  if (e.target.classList.contains('nav-link')) {
    navLinks.classList.remove('open');
    hamburgerBtn.classList.remove('active');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
  }
});

/* ─────────────────────────────────────────
   SEARCH
───────────────────────────────────────── */
searchToggleBtn.addEventListener('click', () => {
  searchBar.classList.add('open');
  searchInput.focus();
});
searchCloseBtn.addEventListener('click', closeSearch);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSearch(); });

function closeSearch() {
  searchBar.classList.remove('open');
  searchInput.value = '';
  searchQuery = '';
  renderProducts();
}

searchInput.addEventListener('input', () => {
  searchQuery = searchInput.value.toLowerCase().trim();
  renderProducts();
  if (searchQuery && window.scrollY < $('#shop').offsetTop - 100) {
    $('#shop').scrollIntoView({ behavior: 'smooth' });
  }
});

/* ─────────────────────────────────────────
   BACK TO TOP
───────────────────────────────────────── */
backToTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ─────────────────────────────────────────
   TOAST NOTIFICATION
───────────────────────────────────────── */
let toastTimer;
function showToast(message, icon = 'fa-check-circle') {
  clearTimeout(toastTimer);
  toast.innerHTML = `<i class="fas ${icon}"></i> ${message}`;
  toast.classList.add('show');
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}

/* ─────────────────────────────────────────
   STAR RATING GENERATOR
───────────────────────────────────────── */
function generateStars(rating) {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return (
    '<i class="fas fa-star"></i>'.repeat(full) +
    (half ? '<i class="fas fa-star-half-alt"></i>' : '') +
    '<i class="far fa-star"></i>'.repeat(empty)
  );
}

/* ─────────────────────────────────────────
   PRODUCT RENDERING
───────────────────────────────────────── */
function getFilteredProducts() {
  return products.filter(p => {
    const matchCategory = activeFilter === 'all' || p.category === activeFilter;
    const matchSearch   = !searchQuery ||
      p.name.toLowerCase().includes(searchQuery) ||
      p.category.toLowerCase().includes(searchQuery);
    return matchCategory && matchSearch;
  });
}

function isInCart(id) {
  return cart.some(item => item.id === id);
}

function renderProducts() {
  const filtered = getFilteredProducts();
  productGrid.innerHTML = '';

  if (filtered.length === 0) {
    noResults.classList.remove('hidden');
    return;
  }
  noResults.classList.add('hidden');

  filtered.forEach((p, index) => {
    const inCart = isInCart(p.id);
    const card   = document.createElement('article');
    card.className = 'product-card';
    card.style.animationDelay = `${index * 0.07}s`;
    card.setAttribute('data-id', p.id);
    card.setAttribute('aria-label', `${p.name} – $${p.price}`);

    card.innerHTML = `
      <div class="product-img-wrap">
        <img
          src="${p.image}"
          alt="${p.name}"
          class="product-img"
          loading="lazy"
          onerror="this.src='https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=500&auto=format'"
        />
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        <button
          class="product-wishlist"
          data-wish="${p.id}"
          aria-label="Add to wishlist"
          title="Add to Wishlist"
        >
          <i class="far fa-heart"></i>
        </button>
      </div>
      <div class="product-category">${p.category}</div>
      <div class="product-info">
        <h3 class="product-name">${p.name}</h3>
        <p class="product-price">$${p.price.toLocaleString()}</p>
        <div class="product-rating">
          <span class="stars-filled">${generateStars(p.rating)}</span>
          <span class="rating-count">(${p.reviewCount})</span>
        </div>
        <button
          class="add-to-cart-btn ${inCart ? 'in-cart' : ''}"
          data-cart="${p.id}"
          aria-label="${inCart ? 'Added to cart' : 'Add to cart'}: ${p.name}"
        >
          <i class="fas ${inCart ? 'fa-check' : 'fa-shopping-bag'}"></i>
          ${inCart ? 'Added' : 'Add to Cart'}
        </button>
      </div>
    `;
    productGrid.appendChild(card);
  });

  // Attach add-to-cart events
  $$('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.getAttribute('data-cart'), 10);
      addToCart(id, btn);
    });
  });

  // Attach wishlist toggle events
  $$('.product-wishlist').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('liked');
      const icon = btn.querySelector('i');
      icon.classList.toggle('far');
      icon.classList.toggle('fas');
    });
  });
}

/* ─────────────────────────────────────────
   FILTER HANDLING
───────────────────────────────────────── */
filterBar.addEventListener('click', e => {
  if (!e.target.classList.contains('filter-btn')) return;
  $$('.filter-btn').forEach(b => b.classList.remove('active'));
  e.target.classList.add('active');
  activeFilter = e.target.getAttribute('data-filter');
  renderProducts();
});

/* ─────────────────────────────────────────
   CART: CORE FUNCTIONS
───────────────────────────────────────── */
function addToCart(id, btn) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
    showToast(`${product.name} × ${existing.qty} in cart`, 'fa-shopping-bag');
  } else {
    cart.push({ ...product, qty: 1 });
    showToast(`${product.name} added to cart! 💎`, 'fa-gem');
  }

  saveCart();
  updateCartUI();
  updateCartCounter();

  // Update button state
  if (btn) {
    btn.classList.add('in-cart');
    btn.innerHTML = '<i class="fas fa-check"></i> Added';
  }
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  updateCartUI();
  updateCartCounter();
  renderProducts(); // refresh button states
}

function updateQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
  updateCartUI();
  updateCartCounter();
}

function saveCart() {
  localStorage.setItem('lumiere_cart', JSON.stringify(cart));
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function updateCartCounter() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCount.textContent = totalItems;
  cartCount.classList.toggle('visible', totalItems > 0);
}

/* ─────────────────────────────────────────
   CART: RENDER
───────────────────────────────────────── */
function updateCartUI() {
  if (cart.length === 0) {
    cartBody.innerHTML = `
      <div class="cart-empty">
        <i class="fas fa-shopping-bag"></i>
        <p>Your cart is empty.<br/>Discover our exquisite collection!</p>
        <button class="btn btn-gold" id="cart-empty-shop-btn">Shop Now</button>
      </div>
    `;
    cartFooter.style.display = 'none';

    $('#cart-empty-shop-btn')?.addEventListener('click', () => {
      closeCart();
      $('#shop').scrollIntoView({ behavior: 'smooth' });
    });
    return;
  }

  cartFooter.style.display = 'block';
  cartBody.innerHTML = cart
    .map(item => `
      <div class="cart-item" data-item="${item.id}">
        <img
          src="${item.image}"
          alt="${item.name}"
          class="cart-item-img"
          onerror="this.src='https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=500&auto=format'"
        />
        <div class="cart-item-info">
          <p class="cart-item-name" title="${item.name}">${item.name}</p>
          <p class="cart-item-price">$${(item.price * item.qty).toLocaleString()}</p>
          <div class="cart-qty-controls">
            <button class="qty-btn" data-action="dec" data-id="${item.id}" aria-label="Decrease quantity">−</button>
            <span class="qty-value" aria-label="Quantity: ${item.qty}">${item.qty}</span>
            <button class="qty-btn" data-action="inc" data-id="${item.id}" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <button class="cart-item-remove" data-remove="${item.id}" aria-label="Remove ${item.name} from cart">
          <i class="fas fa-trash-alt"></i>
        </button>
      </div>
    `)
    .join('');

  // Update total
  cartTotal.textContent = `$${getCartTotal().toLocaleString()}`;

  // Attach qty & remove events
  $$('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id    = parseInt(btn.getAttribute('data-id'), 10);
      const delta = btn.getAttribute('data-action') === 'inc' ? 1 : -1;
      updateQty(id, delta);
    });
  });

  $$('.cart-item-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.getAttribute('data-remove'), 10);
      btn.closest('.cart-item').style.opacity = '0';
      btn.closest('.cart-item').style.transform = 'translateX(40px)';
      btn.closest('.cart-item').style.transition = '0.3s ease';
      setTimeout(() => removeFromCart(id), 300);
    });
  });
}

/* ─────────────────────────────────────────
   CART: OPEN / CLOSE
───────────────────────────────────────── */
function openCart() {
  cartSidebar.classList.add('open');
  cartOverlay.classList.add('active');
  cartOverlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  cartSidebar.classList.remove('open');
  cartOverlay.classList.remove('active');
  cartOverlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

cartToggleBtn.addEventListener('click', () => {
  if (cartSidebar.classList.contains('open')) closeCart();
  else openCart();
});
cartCloseBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);
continueBtn.addEventListener('click', closeCart);

/* ─────────────────────────────────────────
   CHECKOUT
───────────────────────────────────────── */
checkoutBtn.addEventListener('click', () => {
  if (cart.length === 0) return;
  showToast('Redirecting to secure checkout… 🔒', 'fa-lock');
  // In production, redirect to checkout page
});

/* ─────────────────────────────────────────
   CONTACT FORM
───────────────────────────────────────── */
contactForm.addEventListener('submit', e => {
  e.preventDefault();

  const name    = $('#contact-name').value.trim();
  const email   = $('#contact-email').value.trim();
  const message = $('#contact-message').value.trim();

  if (!name || !email || !message) {
    showToast('Please fill in all required fields.', 'fa-exclamation-circle');
    return;
  }

  const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailReg.test(email)) {
    showToast('Please enter a valid email address.', 'fa-exclamation-circle');
    return;
  }

  // Simulate form submission
  const submitBtn = $('#contact-submit-btn');
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';
  submitBtn.disabled  = true;

  setTimeout(() => {
    contactForm.reset();
    submitBtn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
    submitBtn.disabled  = false;
    showToast('✨ Message sent! We\'ll get back to you soon.', 'fa-envelope');
  }, 1500);
});

/* ─────────────────────────────────────────
   NEWSLETTER FORM
───────────────────────────────────────── */
newsletterForm.addEventListener('submit', e => {
  e.preventDefault();
  const email = $('#newsletter-email').value.trim();
  if (!email) return;

  const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailReg.test(email)) {
    showToast('Please enter a valid email.', 'fa-exclamation-circle');
    return;
  }

  newsletterForm.reset();
  showToast('Welcome to Lumière! Check your inbox for a special gift. 🎁', 'fa-envelope');
});

/* ─────────────────────────────────────────
   FOOTER COLLECTION LINKS
───────────────────────────────────────── */
document.querySelectorAll('.footer-col a[data-filter]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const filter = link.getAttribute('data-filter');
    activeFilter = filter;

    // Update filter bar UI
    $$('.filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-filter') === filter);
    });

    renderProducts();
    document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
  });
});

/* ─────────────────────────────────────────
   SCROLL-REVEAL ANIMATION (Intersection Observer)
───────────────────────────────────────── */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

function initScrollReveal() {
  const targets = document.querySelectorAll(
    '.testimonial-card, .about-feature, .contact-item, .footer-col'
  );
  targets.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(el);
  });
}

/* ─────────────────────────────────────────
   SMOOTH SCROLL FOR ANCHOR LINKS
───────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }
  });
});

/* ─────────────────────────────────────────
   KEYBOARD TRAP IN CART (accessibility)
───────────────────────────────────────── */
cartSidebar.addEventListener('keydown', e => {
  if (e.key !== 'Tab') return;
  const focusable = cartSidebar.querySelectorAll('button, input, [href]');
  const first = focusable[0];
  const last  = focusable[focusable.length - 1];

  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
});

/* ─────────────────────────────────────────
   INITIALIZE
───────────────────────────────────────── */
function init() {
  renderProducts();
  updateCartUI();
  updateCartCounter();
  initScrollReveal();
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  backToTopBtn.classList.toggle('visible', window.scrollY > 400);
}

document.addEventListener('DOMContentLoaded', init);

/**
 * Maison Blanc Theme - Main JavaScript
 * Handles cart functionality, animations, and interactivity
 */

document.addEventListener('DOMContentLoaded', function() {
  // Initialize theme
  initializeParticles();
  initializeParallax();
  initializeProductCards();
  initializeWishlist();
  initializeNewsletter();
});

/**
 * Generate floating particles in hero
 */
function initializeParticles() {
  const particlesContainer = document.getElementById('particles');
  if (!particlesContainer) return;

  for (let i = 0; i < 18; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.animationDuration = (14 + Math.random() * 20) + 's';
    particle.style.animationDelay = (Math.random() * 12) + 's';
    particle.style.opacity = 0;
    particlesContainer.appendChild(particle);
  }
}

/**
 * Mouse parallax effect on hero
 */
function initializeParallax() {
  const fabric = document.querySelector('.fabric');
  const content = document.querySelector('.content');

  if (!fabric || !content) return;

  document.addEventListener('mousemove', function(e) {
    const x = (e.clientX / window.innerWidth - 0.5) * 18;
    const y = (e.clientY / window.innerHeight - 0.5) * 12;

    fabric.style.transform = `translate(${x * 0.4}px, ${y * 0.3}px)`;
    content.style.transform = `translate(${-x * 0.15}px, ${-y * 0.1}px)`;
  });
}

/**
 * Handle product card interactions
 */
function initializeProductCards() {
  const addToCartButtons = document.querySelectorAll('.add-to-cart');

  addToCartButtons.forEach(button => {
    button.addEventListener('click', handleAddToCart);
  });
}

/**
 * Handle Add to Cart button click
 */
function handleAddToCart(e) {
  e.preventDefault();

  const form = e.target.closest('form');
  if (!form) return;

  const formData = new FormData(form);

  // Add to cart via Shopify API
  fetch('/cart/add.js', {
    method: 'POST',
    body: formData
  })
  .then(response => response.json())
  .then(data => {
    // Update cart count
    updateCartCount();
    showNotification('Product added to cart!');
  })
  .catch(error => {
    console.error('Error:', error);
    showNotification('Error adding to cart', 'error');
  });
}

/**
 * Update cart count display
 */
function updateCartCount() {
  fetch('/cart.js')
    .then(response => response.json())
    .then(data => {
      const cartCountEl = document.querySelector('.cart-count');
      if (cartCountEl) {
        cartCountEl.textContent = data.item_count;
      }
    });
}

/**
 * Wishlist toggle functionality
 */
function initializeWishlist() {
  const wishlistButtons = document.querySelectorAll('.wishlist-btn');

  wishlistButtons.forEach(button => {
    button.addEventListener('click', handleWishlistToggle);
  });
}

/**
 * Handle wishlist button click
 */
function handleWishlistToggle(e) {
  e.preventDefault();
  const button = e.target;
  const productCard = button.closest('.product-card');
  const productName = productCard?.querySelector('.product-name')?.textContent || 'Item';
  const productId = productCard?.dataset.productId;

  // Toggle heart
  const isFilled = button.textContent === '♥';
  button.textContent = isFilled ? '♡' : '♥';
  button.style.color = isFilled ? 'var(--color-gray)' : 'var(--color-accent)';

  // Save to localStorage
  if (productId) {
    const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    if (!isFilled) {
      wishlist.push(productId);
    } else {
      const index = wishlist.indexOf(productId);
      if (index > -1) wishlist.splice(index, 1);
    }
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }

  // Show notification
  showNotification(isFilled ? 'Removed from wishlist' : 'Added to wishlist');
}

/**
 * Newsletter form submission
 */
function initializeNewsletter() {
  const newsletterForm = document.querySelector('.newsletter-form');
  if (!newsletterForm) return;

  const form = newsletterForm.closest('form');
  if (form) {
    form.addEventListener('submit', handleNewsletterSubmit);
  }
}

/**
 * Handle newsletter subscription
 */
function handleNewsletterSubmit(e) {
  e.preventDefault();

  const form = e.target;
  const formData = new FormData(form);

  // Use Shopify's customer newsletter endpoint
  fetch('/contact', {
    method: 'POST',
    body: formData,
    headers: {
      'X-Requested-With': 'XMLHttpRequest'
    }
  })
  .then(response => {
    if (response.ok) {
      form.reset();
      showNotification('Thank you for subscribing!');
    } else {
      showNotification('Error subscribing. Please try again.', 'error');
    }
  })
  .catch(error => {
    console.error('Error:', error);
    showNotification('Error subscribing. Please try again.', 'error');
  });
}

/**
 * Show notification toast
 */
function showNotification(message, type = 'success') {
  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: ${type === 'success' ? 'var(--color-accent)' : '#d32f2f'};
    color: var(--color-bg);
    padding: 16px 24px;
    border-radius: 4px;
    font-size: 0.85rem;
    z-index: 1000;
    animation: slideUp 0.3s ease;
  `;

  document.body.appendChild(notification);

  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.animation = 'slideDown 0.3s ease';
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 3000);
}

/**
 * Load wishlist on page load
 */
function loadWishlist() {
  const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
  const wishlistButtons = document.querySelectorAll('.wishlist-btn');

  wishlistButtons.forEach(button => {
    const productCard = button.closest('.product-card');
    const productId = productCard?.dataset.productId;

    if (productId && wishlist.includes(productId)) {
      button.textContent = '♥';
      button.style.color = 'var(--color-accent)';
    }
  });
}

/**
 * Smooth scroll to section
 */
function smoothScroll(target) {
  const element = document.querySelector(target);
  if (element) {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
}

/**
 * Initialize on page load
 */
window.addEventListener('load', function() {
  loadWishlist();
});

/**
 * CSS Animations
 */
const style = document.createElement('style');
style.textContent = `
  @keyframes slideUp {
    from {
      transform: translateY(20px);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }

  @keyframes slideDown {
    from {
      transform: translateY(0);
      opacity: 1;
    }
    to {
      transform: translateY(20px);
      opacity: 0;
    }
  }

  @keyframes particleFloat {
    0% {
      transform: translateY(0) translateX(0);
      opacity: 0;
    }
    10% {
      opacity: 1;
    }
    90% {
      opacity: 0.5;
    }
    100% {
      transform: translateY(-100vh) translateX(30px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Export functions for global use
window.maisonBlanc = {
  smoothScroll,
  showNotification,
  handleAddToCart,
  handleWishlistToggle,
  loadWishlist
};

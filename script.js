// Simple cart count placeholder (localStorage ready for later)
document.addEventListener('DOMContentLoaded', () => {
  const countEl = document.getElementById('cart-count');
  if (countEl) {
    const count = localStorage.getItem('ripperz-cart-count') || 0;
    countEl.textContent = count;
  }
});

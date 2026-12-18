// Pencegahan klik ganda pada tombol submit form
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('form').forEach((form) => {
    form.addEventListener('submit', () => {
      const btn = form.querySelector('button[type="submit"]');
      if (btn) {
        btn.setAttribute('aria-busy', 'true');
      }
    });
  });
});

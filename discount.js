document.addEventListener("DOMContentLoaded", () => {
  const toastEl = document.getElementById('liveToast');
  const toast = bootstrap.Toast.getOrCreateInstance(toastEl, { autohide: false });

  document.getElementById('discount-row').addEventListener('click', e => {
    if (e.target.classList.contains('discount')) {
      e.preventDefault();

      toastEl.querySelector('[data-field="product"]').textContent = e.target.dataset.product;
      toastEl.querySelector('[data-field="title"]').textContent   = e.target.dataset.title;
      toastEl.querySelector('[data-field="code"]').textContent    = e.target.dataset.code;

      toast.show();
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') toast.hide();
  });
});
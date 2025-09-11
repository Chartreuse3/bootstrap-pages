document.addEventListener("DOMContentLoaded", function() {
  
  const elem = document.getElementById('dob');
    const datepicker = new Datepicker(elem, {
    // options
    autohide: true,
    format: 'MM-dd'
  });

  // uncheck all boxes by default (Firefox)
  document.querySelectorAll('.form-check-input').forEach(c => c.checked = false);
    // event listener for check/uncheck
  document.getElementById('checkbox-card').addEventListener('change', function(e){
    if (e.target.classList.contains('form-check-input')) {
            const elem = document.getElementById(e.target.id + 'Img');
      elem.style.visibility = "visible";
      elem.classList.remove("animate__animated", "animate__bounceInDown", "animate__bounceOutUp");
      e.target.checked ?
        elem.classList.add("animate__animated", "animate__bounceInDown") :
        elem.classList.add("animate__animated", "animate__bounceOutUp");
    }
  });

  const animations = [
    "animate__bounce",
    "animate__flash",
    "animate__pulse",
    "animate__rubberBand",
    "animate__shakeX",
    "animate__shakeY",
    "animate__headShake",
    "animate__swing",
    "animate__tada",
    "animate__wobble",
    "animate__jello",
    "animate__heartBeat"
  ];

    const h1 = document.querySelector(".greeting");
  const randomAnim = animations[Math.floor(Math.random() * animations.length)];
  h1.classList.add(randomAnim);

  const toggleBtn = document.createElement("button");
  toggleBtn.type = "button";
  toggleBtn.className = "btn btn-sm btn-secondary mb-3";
  toggleBtn.textContent = "Toggle All Balloons";
  document.getElementById("checkbox-card").prepend(toggleBtn);
  toggleBtn.addEventListener("click", function () {
    const checkboxes = document.querySelectorAll('#checkbox-card .form-check-input');
    const allChecked = Array.from(checkboxes).every(cb => cb.checked);
    checkboxes.forEach(cb => cb.checked = !allChecked);
    checkboxes.forEach(cb => cb.dispatchEvent(new Event("change")));
  });

  const balloonColors = {
    red: "red",
    green: "green",
    blue: "blue"
  };
  document.querySelectorAll('#checkbox-card label').forEach(label => {
    label.addEventListener("mouseenter", () => {
      const colorKey = label.getAttribute("for");
      if (balloonColors[colorKey]) {
        h1.style.color = balloonColors[colorKey];
      }
    });
    label.addEventListener("mouseleave", () => {
      h1.style.color = "slategray";
    });
  });

  document.getElementById('submit').addEventListener('click', function () {
    const checkboxes = document.querySelectorAll('#checkbox-card .form-check-input');
    const anyChecked = Array.from(checkboxes).some(cb => cb.checked);
    if (!anyChecked) {
      showToast("Please select at least one balloon!");
    }
  });

  function showToast(message) {
    const toastEl = document.createElement("div");
    toastEl.className = "toast align-items-center text-bg-warning border-0 position-fixed top-0 end-0 m-3";
    toastEl.setAttribute("role", "alert");
    toastEl.setAttribute("aria-live", "assertive");
    toastEl.setAttribute("aria-atomic", "true");
    toastEl.innerHTML = `
      <div class="d-flex">
        <div class="toast-body">${message}</div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
      </div>
    `;
    document.body.appendChild(toastEl);
    const toast = new bootstrap.Toast(toastEl, { delay: 3000 });
    toast.show();
    toastEl.addEventListener("hidden.bs.toast", () => toastEl.remove());
  }
});
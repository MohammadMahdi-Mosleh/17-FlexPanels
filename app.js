"use strict";
function active(e) {
    const target = e.target;
    target.classList.toggle("active");
}
window.addEventListener("click", active);

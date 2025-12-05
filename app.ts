function active(e: Event) {
  const target = e.target as HTMLElement;

  target.classList.toggle("active");
}

window.addEventListener("click", active);

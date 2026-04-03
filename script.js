function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("active");
}

document.getElementById("year").textContent = new Date().getFullYear();
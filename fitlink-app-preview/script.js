function nextScreen(id) {
  const current = document.querySelector('.screen.active');
  if (current) current.classList.remove('active');
  document.getElementById(id).classList.add('active');
}
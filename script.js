
function showDate() {
  const d = new Date();
  const txt = d.toLocaleDateString('en-GB'); 
  const dateBox = document.getElementById('dateBox');
  if (dateBox) dateBox.textContent = txt;
}

 
function welcomeAction() {
  alert('Welcome to Pucker Up! 🍬 Enjoy your sweetest day!');
}


document.addEventListener('DOMContentLoaded', function () {
  showDate();
  const btn = document.getElementById('welcomeBtn');
  if (btn) btn.addEventListener('click', welcomeAction);
});



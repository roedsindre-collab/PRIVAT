const registerForm = document.getElementById('register-form');
const loginForm = document.getElementById('login-form');
const goLogin = document.getElementById('go-login');
const goRegister = document.getElementById('go-register');
const registerBox = document.getElementById('register-box');
const loginBox = document.getElementById('login-box');

const popup = document.getElementById('popup-message');
const popupText = document.getElementById('popup-text');
const closePopup = document.getElementById('close-popup');

// Bytte mellom register og login
document.getElementById('go-login').onclick = () => {
  registerBox.style.display = 'none';
  loginBox.style.display = 'block';
}
document.getElementById('go-register').onclick = () => {
  loginBox.style.display = 'none';
  registerBox.style.display = 'block';
}

// Funksjon for popup
function showPopup(msg){
  popupText.innerText = msg;
  popup.style.display = 'flex';
}
closePopup.onclick = () => { popup.style.display = 'none'; }
window.onclick = (e) => { if(e.target == popup) popup.style.display = 'none'; }
window.onkeydown = (e) => { if(e.key === 'Escape') popup.style.display = 'none'; }

// Registrering
registerForm.addEventListener('submit', e=>{
  e.preventDefault();
  const username = document.getElementById('reg-username').value;
  showPopup(`Takk ${username}! Registrering vellykket. 🎉\nRabattkode: 40% på abonnement!`);
  registerForm.reset();
});

// Innlogging
loginForm.addEventListener('submit', e=>{
  e.preventDefault();
  const email = document.getElementById('login-email').value;
  showPopup(`Bruker ${email} logget inn! ✅`);
  loginForm.reset();
});

// Glemt passord
document.getElementById('forgot-password').onclick = (e)=>{
  e.preventDefault();
  showPopup("Hei! Vi har mottatt forespørsel om å endre passord. Klikk lenken i e-posten eller kontakt oss hvis dette ikke var deg!");
}
// Hamburger toggle
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// Logg inn / Registrer popup
document.getElementById('login-btn').onclick = () => {
  registerBox.style.display = 'none';
  loginBox.style.display = 'block';
  popup.style.display = 'flex';
  popupText.innerText = "Logg inn her!";
}

document.getElementById('register-btn').onclick = () => {
  loginBox.style.display = 'none';
  registerBox.style.display = 'block';
  popup.style.display = 'flex';
  popupText.innerText = "Registrer deg her!";
}

// Abonnement knapp popup
document.getElementById('abonnement-btn').onclick = () => {
  showPopup("KOMMER SNART!");
};


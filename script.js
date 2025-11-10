function visLag(lag) {
  const liverpool = document.getElementById('liverpool-lag');
  const real = document.getElementById('real-lag');
  const lag2Hjem = document.getElementById('lag2-hjem');
  const lag2Borte = document.getElementById('lag2-borte');
  const lag3Hjem = document.getElementById('lag3-hjem');
  const lag3Borte = document.getElementById('lag3-borte');

  // Skjul alle lag
  [liverpool, real, lag2Hjem, lag2Borte, lag3Hjem, lag3Borte].forEach(div => {
    if(div) div.style.display = 'none';
  });

  // Velg riktig lag
  let valgtLag;
  switch(lag) {
    case 'liverpool': valgtLag = liverpool; break;
    case 'real': valgtLag = real; break;
    case 'lag2-hjem': valgtLag = lag2Hjem; break;
    case 'lag2-borte': valgtLag = lag2Borte; break;
    case 'lag3-hjem': valgtLag = lag3Hjem; break;
    case 'lag3-borte': valgtLag = lag3Borte; break;
  }

  if(!valgtLag) return;

  valgtLag.style.display = 'grid';

  // Samle spillerne
  const spillere = Array.from(valgtLag.querySelectorAll('.spiller'));
  spillere.forEach(spiller => {
    spiller.classList.remove('glow');
    spiller.style.opacity = 0;
  });

  // Glow-animasjon sekvensielt
  spillere.forEach((spiller, index) => {
    setTimeout(() => spiller.classList.add('glow'), index * 500);
  });
}
// Popup-funksjonalitet for abonnement
document.addEventListener('DOMContentLoaded', () => {
  const popup = document.getElementById('popup-overlay');
  const closeBtn = document.getElementById('closePopup');

  const closePopup = () => {
    popup.style.animation = 'fadeOut 0.4s ease forwards';
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 400);
  };

  // Lukk ved X
  closeBtn.addEventListener('click', closePopup);

  // Lukk ved klikk utenfor
  popup.addEventListener('click', (e) => {
    if (e.target === popup) closePopup();
  });

  // Lukk ved ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closePopup();
  });
});

// Legg til fadeOut-animasjon
const style = document.createElement('style');
style.innerHTML = `
@keyframes fadeOut {
  from { opacity: 1; }
  to { opacity: 0; }
}`;
document.head.appendChild(style);
function visLag(lagId) {
  document.querySelectorAll('.bane').forEach(div => div.style.display = 'none');
  document.getElementById(lagId).style.display = 'block';
}
function visLag(lagId) {
  const lagDivs = ['real-madrid', 'liverpool'];
  lagDivs.forEach(id => document.getElementById(id).style.display = 'none');

  const lag = document.getElementById(lagId);
  lag.style.display = 'block';

  // Hent alle spiller-diver i dette laget
  const spillere = lag.querySelectorAll('.spiller');

  // Skjul alle først
  spillere.forEach(s => {
    s.style.opacity = 0;
    s.style.transform = 'translateY(20px)';
  });

  // Animer hver spiller med delay
  spillere.forEach((spiller, index) => {
    setTimeout(() => {
      spiller.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      spiller.style.opacity = 1;
      spiller.style.transform = 'translateY(0)';
    }, index * 200); // 200ms mellom hver spiller
  });
}
function visLag(lagId) {
  const lagDivs = ['real-madrid', 'liverpool'];
  lagDivs.forEach(id => document.getElementById(id).style.display = 'none');

  const lag = document.getElementById(lagId);
  lag.style.display = 'block';

  // Hent alle spiller-diver i dette laget
  const spillere = lag.querySelectorAll('.spiller');

  // Skjul alle først
  spillere.forEach(s => {
    s.style.opacity = 0;
    s.style.transform = 'translateY(20px)';
  });

  // Animer hver spiller med delay
  spillere.forEach((spiller, index) => {
    setTimeout(() => {
      spiller.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      spiller.style.opacity = 1;
      spiller.style.transform = 'translateY(0)';
    }, index * 200); // 200ms mellom hver spiller
  });
}



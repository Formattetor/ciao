document.addEventListener('DOMContentLoaded', () => {
  const screenRegistrazione = document.getElementById('screen-registrazione');
  const screenConfermato = document.getElementById('screen-confermato');
  const btnConsuma = document.getElementById('btn-consuma');
  const btnBackConferma = document.getElementById('btn-back-conferma');
  const pastoTimestampEl = document.getElementById('pasto-timestamp');
  const pastoCodeEl = document.getElementById('pasto-code');
  const profilePhotos = document.querySelectorAll('.profile-photo');
  const loadingOverlay = document.getElementById('loading-overlay');
  const loadingSpinner = loadingOverlay ? loadingOverlay.querySelector('.loading-spinner') : null;
  let isProcessingMeal = false;

  // Generatore codice casuale: sempre 2 cifre + 2 lettere (es. 67QB)
  function generateVerificationCode() {
    const n1 = Math.floor(Math.random() * 10);
    const n2 = Math.floor(Math.random() * 10);
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const l1 = letters.charAt(Math.floor(Math.random() * letters.length));
    const l2 = letters.charAt(Math.floor(Math.random() * letters.length));
    return `${n1}${n2}${l1}${l2}`;
  }

  // Formatta data e ora esatta del click: DD/MM/YYYY HH:mm:ss
  function formatCurrentTimestamp() {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    return `${day}/${month}/${year} ${hours}:${minutes}:${seconds}`;
  }

  // Click su "Consuma pasto"
  btnConsuma.addEventListener('click', () => {
    if (isProcessingMeal) return;
    isProcessingMeal = true;

    // 1. Salva timestamp del click e genera codice casuale di 2 numeri e 2 lettere
    pastoTimestampEl.textContent = formatCurrentTimestamp();
    pastoCodeEl.textContent = generateVerificationCode();

    // 2. Scurisce istantaneamente lo schermo e fa girare la rotella di 3/4 di giro
    if (loadingOverlay && loadingSpinner) {
      loadingSpinner.classList.remove('spin-3-4');
      void loadingSpinner.offsetWidth; // Forza reset animazione per click successivi
      loadingOverlay.classList.add('active');
      loadingSpinner.classList.add('spin-3-4');

      setTimeout(() => {
        // Passaggio istantaneo alla seconda schermata senza sfumature
        loadingOverlay.classList.remove('active');
        loadingSpinner.classList.remove('spin-3-4');
        screenRegistrazione.classList.remove('active');
        screenConfermato.classList.add('active');
        isProcessingMeal = false;
      }, 700);
    } else {
      screenRegistrazione.classList.remove('active');
      screenConfermato.classList.add('active');
      isProcessingMeal = false;
    }
  });

  // Click su "< Back" dalla schermata di conferma per tornare indietro
  btnBackConferma.addEventListener('click', () => {
    screenConfermato.classList.remove('active');
    screenRegistrazione.classList.add('active');
  });

  // Gestione caricamento foto personalizzata (opzionale da browser / fallback foto.jpg)
  const savedPhoto = localStorage.getItem('mensa_user_photo');
  if (savedPhoto) {
    profilePhotos.forEach(img => {
      img.src = savedPhoto;
    });
  }

  // Permetti di cliccare sulla foto per selezionarne un'altra al volo se si desidera testare foto diverse
  const fileInput = document.createElement('input');
  fileInput.type = 'file';
  fileInput.accept = 'image/*';
  fileInput.style.display = 'none';
  document.body.appendChild(fileInput);

  profilePhotos.forEach(img => {
    img.style.cursor = 'pointer';
    img.title = 'Clicca per cambiare foto (oppure sostituisci foto.jpg su GitHub)';
    img.addEventListener('click', () => {
      fileInput.click();
    });
  });

  fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target.result;
        profilePhotos.forEach(img => {
          img.src = dataUrl;
        });
        try {
          localStorage.setItem('mensa_user_photo', dataUrl);
        } catch (err) {
          console.warn('Impossibile salvare in localStorage:', err);
        }
      };
      reader.readAsDataURL(file);
    }
  });

  // --- Gestione Schermo Intero & Modal iOS ---
  const fullscreenBtns = document.querySelectorAll('.nav-fullscreen-btn');
  const iosModal = document.getElementById('ios-install-modal');
  const btnCloseModal = document.getElementById('btn-close-modal');
  const btnModalOk = document.getElementById('btn-modal-ok');

  // Rileva se il dispositivo è iOS (iPhone / iPad)
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || 
                (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  // Rileva se l'app è già aperta in modalità standalone (senza barre del browser)
  const isStandalone = window.navigator.standalone === true || 
                       window.matchMedia('(display-mode: standalone)').matches ||
                       window.matchMedia('(display-mode: fullscreen)').matches;

  if (isIOS && isStandalone) {
    document.documentElement.classList.add('ios-standalone');

    const updateStandaloneHeight = () => {
      const frame = document.querySelector('.device-frame');
      if (!frame) return;
      if (window.innerWidth < window.innerHeight && window.screen && window.innerHeight < window.screen.height) {
        frame.style.height = `${window.screen.height}px`;
        frame.style.bottom = 'auto';
      } else {
        frame.style.height = '';
        frame.style.bottom = '';
      }
    };

    updateStandaloneHeight();
    window.addEventListener('resize', updateStandaloneHeight);
  }

  function isFullscreenActive() {
    return !!(document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement);
  }

  function toggleFullscreen() {
    const docEl = document.documentElement;
    if (!isFullscreenActive()) {
      if (docEl.requestFullscreen) {
        docEl.requestFullscreen().catch(() => {});
      } else if (docEl.webkitRequestFullscreen) {
        docEl.webkitRequestFullscreen();
      } else if (docEl.msRequestFullscreen) {
        docEl.msRequestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      } else if (document.msExitFullscreen) {
        document.msExitFullscreen();
      }
    }
  }

  fullscreenBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      // Se su iOS e non ancora aggiunto a Home Screen, mostra il modal con la guida
      if (isIOS && !isStandalone) {
        if (iosModal) iosModal.classList.add('active');
      } else {
        // Su Android, Chrome, PC o se supportato, attiva/disattiva il vero schermo intero
        toggleFullscreen();
      }
    });
  });

  // Chiusura del modal iOS
  function closeModal() {
    if (iosModal) iosModal.classList.remove('active');
  }

  if (btnCloseModal) btnCloseModal.addEventListener('click', closeModal);
  if (btnModalOk) btnModalOk.addEventListener('click', closeModal);
  if (iosModal) {
    iosModal.addEventListener('click', (e) => {
      if (e.target === iosModal) closeModal();
    });
  }
});


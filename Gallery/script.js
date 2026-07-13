const loginView = document.getElementById('loginView');
const mainView = document.getElementById('mainView');
const homeView = document.getElementById('homeView');
const settingsView = document.getElementById('settingsView');
const loginForm = document.getElementById('loginForm');
const settingsForm = document.getElementById('settingsForm');
const loginMessage = document.getElementById('loginMessage');
const settingsMessage = document.getElementById('settingsMessage');
const welcomeName = document.getElementById('welcomeName');
const profileName = document.getElementById('profileName');
const profilePassword = document.getElementById('profilePassword');
const featureGrid = document.getElementById('featureGrid');
const galleryGrid = document.getElementById('galleryGrid');
const logoutBtn = document.getElementById('logoutBtn');
const authKey = 'sivaGalleryAuth';
const profileKey = 'sivaGalleryProfile';

const galleryImages = [
  { title: 'Ethics & Compliance', src: 'img/Ethics & Compliance.webp' },
  { title: 'HR Induction Deck', src: 'img/HR Induction Deck.webp' },
  { title: 'OEM Deep Dives', src: 'img/OEM Deep Dives.webp' },
  { title: 'OEM Partner NHO', src: 'img/OEM Partner NHO.webp' },
  { title: 'Partner Strategy', src: 'img/Partner Strategy.webp' },
  { title: 'Sales Excellence Academy', src: 'img/Sales Excellence Academy.webp' },
  { title: 'What AICERA Sells', src: 'img/What AICERA Sells.webp' }
];

function getProfile() {
  const saved = localStorage.getItem(profileKey);
  if (saved) {
    return JSON.parse(saved);
  }

  const defaultProfile = { name: 'Siva', password: 'qweasd' };
  localStorage.setItem(profileKey, JSON.stringify(defaultProfile));
  return defaultProfile;
}

function saveProfile(profile) {
  localStorage.setItem(profileKey, JSON.stringify(profile));
}

function isLoggedIn() {
  return localStorage.getItem(authKey) === 'true';
}

function showLogin() {
  loginView.classList.remove('d-none');
  mainView.classList.add('d-none');
}

function showMain() {
  loginView.classList.add('d-none');
  mainView.classList.remove('d-none');
  showView('home');
}

function showView(view) {
  const isHome = view === 'home';
  homeView.classList.toggle('d-none', !isHome);
  settingsView.classList.toggle('d-none', isHome);
}

function renderProfile() {
  const profile = getProfile();
  welcomeName.textContent = profile.name;
  profileName.value = profile.name;
  profilePassword.value = profile.password;
}

function renderImages() {
  const featured = galleryImages.slice(0, 3);

  featureGrid.innerHTML = featured
    .map(
      (item) => `
        <div class="col-12 feature-card">
          <div class="card shadow-sm border-0 rounded-4 overflow-hidden">
            <img src="${item.src}" alt="${item.title}" />
            <div class="card-body">
              <h6 class="fw-semibold mb-0">${item.title}</h6>
            </div>
          </div>
        </div>
      `
    )
    .join('');

  galleryGrid.innerHTML = galleryImages
    .map(
      (item) => `
        <div class="col-md-6 col-xl-4">
          <div class="card shadow-sm border-0 rounded-4 overflow-hidden gallery-card">
            <img src="${item.src}" alt="${item.title}" />
            <div class="card-body">
              <h5 class="card-title fw-semibold">${item.title}</h5>
              <p class="card-text text-muted">A polished gallery image from your uploaded collection.</p>
            </div>
          </div>
        </div>
      `
    )
    .join('');
}

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const profile = getProfile();
  const enteredName = document.getElementById('loginName').value.trim();
  const enteredPassword = document.getElementById('loginPassword').value;

  if (enteredName === profile.name && enteredPassword === profile.password) {
    localStorage.setItem(authKey, 'true');
    loginMessage.className = 'alert alert-success mt-3';
    loginMessage.textContent = 'Login successful.';
    loginMessage.classList.remove('d-none');
    showMain();
  } else {
    loginMessage.className = 'alert alert-danger mt-3';
    loginMessage.textContent = 'Invalid name or password.';
    loginMessage.classList.remove('d-none');
  }
});

settingsForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = profileName.value.trim();
  const password = profilePassword.value;

  if (!name || !password) {
    settingsMessage.className = 'alert alert-danger mt-3';
    settingsMessage.textContent = 'Name and password are required.';
    settingsMessage.classList.remove('d-none');
    return;
  }

  const updatedProfile = { name, password };
  saveProfile(updatedProfile);
  renderProfile();
  settingsMessage.className = 'alert alert-success mt-3';
  settingsMessage.textContent = 'Profile updated successfully.';
  settingsMessage.classList.remove('d-none');
});

logoutBtn.addEventListener('click', () => {
  localStorage.removeItem(authKey);
  showLogin();
});

document.querySelectorAll('[data-view]').forEach((button) => {
  button.addEventListener('click', () => {
    const view = button.getAttribute('data-view');
    if (view) {
      showView(view);
    }
  });
});

document.addEventListener('DOMContentLoaded', () => {
  renderProfile();
  renderImages();

  if (isLoggedIn()) {
    showMain();
  } else {
    showLogin();
  }
});

// Toggle theme functionality
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const profileLinks = document.querySelectorAll('.profiles-list a[data-profile-name][data-profile-image]');

// Check for saved theme preference or default to dark mode
const currentTheme = localStorage.getItem('theme') || 'dark';
if (themeToggle) {
    if (currentTheme === 'light') {
        body.classList.add('light-mode');
        themeToggle.textContent = '☀️';
    } else {
        themeToggle.textContent = '🌙';
    }
}

// Toggle theme on button click
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('light-mode');
        const isLightMode = body.classList.contains('light-mode');
        themeToggle.textContent = isLightMode ? '☀️' : '🌙';
        localStorage.setItem('theme', isLightMode ? 'light' : 'dark');
    });
}

// Save selected profile to localStorage when a profile is clicado
profileLinks.forEach(link => {
    link.addEventListener('click', () => {
        const profileName = link.dataset.profileName; // nome do perfil selecionado
        const profileImage = link.dataset.profileImage; // imagem do perfil selecionado

        if (profileName && profileImage) {
            localStorage.setItem('perfilAtivoNome', profileName); // grava nome escolhido
            localStorage.setItem('perfilAtivoImagem', profileImage); // grava imagem escolhida
        }
    });
});

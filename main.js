const themeCheckbox = document.getElementById('theme-checkbox');

// 1. Au chargement de la page, on vérifie si un thème était mémorisé
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.documentElement.classList.add('dark-theme');
    themeCheckbox.checked = true; // Met l'interrupteur dans la bonne position
}

// 2. Quand on clique sur le switch, on change le thème ET on sauvegarde le choix
themeCheckbox.addEventListener('change', () => {
    document.documentElement.classList.toggle('dark-theme');
    
    if (document.documentElement.classList.contains('dark-theme')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }
});
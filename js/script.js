const themeCheckbox = document.getElementById('theme-checkbox');

// 1. Au chargement de la page, on vérifie si un thème était mémorisé
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.documentElement.classList.add('dark-theme');
    if (themeCheckbox) {
        themeCheckbox.checked = true; // Met l'interrupteur dans la bonne position
    }
}

// 2. Quand on clique sur le switch, on change le thème ET on sauvegarde le choix
if (themeCheckbox) {
    themeCheckbox.addEventListener('change', () => {
        document.documentElement.classList.toggle('dark-theme');

        if (document.documentElement.classList.contains('dark-theme')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
    });
}

// --- 1. Afficheur PDF (changement CV / LM + agrandissement de la zone) ---
const docButtons = document.querySelectorAll('.doc-btn[data-doc]');
const pdfFrame = document.getElementById('pdf-frame');
const docDirectLink = document.getElementById('doc-direct-link');
const docCaption = document.getElementById('doc-caption');
const toggleHeightBtn = document.getElementById('toggle-doc-height');
const pdfScrollBox = document.getElementById('pdf-scroll-box');

if (docButtons.length && pdfFrame && docDirectLink && docCaption) {
    docButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const docPath = btn.getAttribute('data-doc');
            const docLabel = btn.getAttribute('data-label');

            docButtons.forEach((b) => b.classList.remove('is-active'));
            btn.classList.add('is-active');

            pdfFrame.src = docPath;
            docDirectLink.href = docPath;
            docCaption.textContent = `Document affiché : ${docLabel} — Stage BTS SIO SISR (24 mai au 25 juin 2027)`;
        });
    });
}

if (toggleHeightBtn && pdfScrollBox) {
    toggleHeightBtn.addEventListener('click', () => {
        const expanded = pdfScrollBox.classList.toggle('is-expanded');
        toggleHeightBtn.textContent = expanded ? 'Réduire la zone' : 'Agrandir la zone';
    });
}

// --- 2. Carte OpenStreetMap avec Leaflet ---
const mapContainer = document.getElementById('osm-map');
if (mapContainer && typeof L !== 'undefined') {
    const map = L.map('osm-map').setView([43.55, -0.85], 8);

    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 19,
        attribution: 'Tiles &copy; Esri'
    }).addTo(map);

    const places = [
        {
            coords: [43.4832, -1.4781],
            title: 'Bayonne - Lycée Louis de Foix / Zone de mobilité stage',
            role: 'BTS SIO (spécialité SISR visée au 2e semestre), Périmètre de déplacement (véhicule personnel GPL)',
            desc: 'Établissement actuel sur la Côte basque, point d\'ancrage de ma formation en première année.'
        },
        {
            coords: [43.2951, -0.3708],
            title: 'Pau - Lycée Saint-Cricq / Zone de mobilité stage',
            role: 'Bac STI2D option SIN (Mention TB, Félicitations du jury), Périmètre de déplacement (véhicule personnel GPL)',
            desc: 'Ancien lycée où j\'ai obtenu mon baccalauréat technologique ; secteur de mobilité régulière.'
        },
        {
            coords: [43.2329, 0.0781],
            title: 'Tarbes - Lycée Jean-Dupuy',
            role: 'Projet collectif de revégétalisation (mars 2024)',
            desc: 'Participation à la plantation d\'arbres et de haies dans l\'établissement.'
        },
        {
            coords: [43.7107, -1.0517],
            title: 'Dax - Zone de mobilité stage',
            role: 'Périmètre de déplacement (véhicule personnel GPL)',
            desc: 'Secteur accessible pour un stage du 24 mai au 25 juin 2027.'
        },
        {
            coords: [43.8927, -0.5019],
            title: 'Mont-de-Marsan - Zone de mobilité stage',
            role: 'Périmètre de déplacement (véhicule personnel GPL)',
            desc: 'Secteur également envisagé dans le Grand Sud-Ouest pour le stage de 1re année.'
        }
    ];

    const titleEl = document.getElementById('map-place-title');
    const roleEl = document.getElementById('map-place-role');
    const descEl = document.getElementById('map-place-desc');

    places.forEach((place) => {
        const marker = L.marker(place.coords).addTo(map);
        marker.bindPopup(`<strong>${place.title}</strong>`);
        marker.on('click', () => {
            if (titleEl) titleEl.textContent = place.title;
            if (roleEl) roleEl.innerHTML = `<strong>Rôle :</strong> ${place.role}`;
            if (descEl) descEl.textContent = place.desc;
        });
    });
}

// --- 3. Boutons "Copier" dans le pied de page ---
document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
        const text = btn.getAttribute('data-copy');
        if (!text) return;

        try {
            await navigator.clipboard.writeText(text);
            const originalLabel = btn.textContent;
            btn.textContent = 'Copié !';
            setTimeout(() => {
                btn.textContent = originalLabel;
            }, 2000);
        } catch {
            btn.textContent = 'Erreur';
            setTimeout(() => {
                btn.textContent = 'Copier';
            }, 2000);
        }
    });
});
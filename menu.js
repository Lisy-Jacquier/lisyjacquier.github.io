
// Menu et pied de page du portfolio
(() => {
    // Chemin du dossier principal
    const racine = new URL('.', document.currentScript.src).href;

    // Fonction pour créer un lien
    const lien = (chemin, texte, classe) =>
        `<a class="${classe}" href="${racine + chemin}">${texte}</a>`;

    // Création du menu
    document.getElementById('menu').innerHTML = `
        <nav class="navbar navbar-dark fixed-top navbar-expand-md">
            <div class="container">

                ${lien('index.html', 'Mon portfolio', 'navbar-brand')}

                <button type="button"
                        class="navbar-toggler"
                        data-toggle="collapse"
                        data-target="#navbar"
                        aria-label="Ouvrir le menu">
                    ☰
                </button>

                <div id="navbar" class="collapse navbar-collapse">
                    <ul class="navbar-nav ml-auto">

                        <li class="nav-item">
                            ${lien('index.html',
                                '<span class="fa fa-home"></span> Accueil',
                                'nav-link')}
                        </li>

                        <li class="nav-item">
                            ${lien('pages/cv.html',
                                '<span class="fa fa-id-badge"></span> CV',
                                'nav-link')}
                        </li>
    
                        <li class="nav-item">
                            ${lien('pages/certifications.html',
                                '<span class="fa fa-check"></span> Certifications',
                                'nav-link')}
                        </li>

                        <li class="nav-item dropdown">
                            <a class="nav-link dropdown-toggle"
                               href="#"
                               data-toggle="dropdown"
                               role="button">
                                <span class="fa fa-list-alt"></span>
                                Réalisations
                            </a>
    
                            <div class="dropdown-menu">
                                <h6 class="dropdown-header">Mes Projets Personnels</h6>

                                ${lien('pages/projetSIMS4.html',
                                    'Projet Jeux SIMS 4',
                                    'dropdown-item')}
                                    
                                <h6 class="dropdown-header">Projets Stages</h6>

                                ${lien('pages/projetStageDGFiP.html',
                                    'Stage à la DGFiP',
                                    'dropdown-item')}
                                    
                                <h6 class="dropdown-header">Projets BTS</h6>

                                ${lien('pages/',
                                    'Projet 1',
                                    'dropdown-item')}
                                ${lien('pages/',
                                    'Projet 2',
                                    'dropdown-item')}    
                            </div>
                        </li>

                        <li class="nav-item">
                            ${lien('pages/contact.html',
                                '<span class="fa fa-envelope"></span> Contact',
                                'nav-link')}
                        </li>

                    </ul>
                </div>
            </div>
        </nav>`;

    // Mettre en évidence la page actuelle
    const pageActuelle = location.pathname;

    document.querySelectorAll('#menu .nav-link').forEach(element => {
        if (element.href && new URL(element.href).pathname === pageActuelle) {
            element.parentElement.classList.add('active');
        }
    });

    // Création du pied de page
   document.getElementById('pied').innerHTML = `
    <footer style="text-align: center;">
        <p>© Lisy Jacquier - 2026</p>
    </footer>`;
})();

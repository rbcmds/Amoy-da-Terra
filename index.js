
const btnMenu = document.getElementById('btn-menu');
const navbar = document.getElementById('navbar');
const iconeMenu = document.querySelector('.icone-menu');
const linksNav = document.querySelectorAll('.navbar a');


btnMenu.addEventListener('click', () => {
   
    navbar.classList.toggle('ativo');
    document.body.classList.toggle('menu-aberto');
   
    if (navbar.classList.contains('ativo')) {
        iconeMenu.textContent = '✕';
    } else {
        iconeMenu.textContent = '☰';
    }
});


linksNav.forEach(link => {
    link.addEventListener('click', () => {
        navbar.classList.remove('ativo');
        iconeMenu.textContent = '☰';
        document.body.classList.remove('menu-aberto');
    });
});

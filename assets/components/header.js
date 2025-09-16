function headerComponent() {
    const headerEl = document.querySelector(".header");

    headerEl.innerHTML = `
        <a href="./index.html"><img src="./assets/img/jsmdevs.svg" alt="" class="logo"></a>
        <button class="hamburger hamburger--minus" type="button">
            <span class="hamburger-box">
                <span class="hamburger-inner"></span>
            </span>
        </button>
        <ul class="header__menu">
            <li class="header__menu-link"><a href="portfolio.html">Portfolio</a></li>
            <li class="header__menu-link"><a href="servicios.html">Servicios</a></li>
            <li class="header__menu-link"><a href="contacto.html">Contacto</a></li>
        </ul>
    `;
btnHamburger();
}

function btnHamburger() {
    const btnHamburger = document.querySelector(".hamburger");
    const headerMenuEl = document.querySelector(".header__menu")

    btnHamburger.addEventListener('click', () => {
        btnHamburger.classList.toggle('is-active');
        headerMenuEl.classList.toggle('menu-expand');
    });
};

headerComponent();


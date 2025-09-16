function footerComponent(){
    const footerEl = document.querySelector(".footer");

    footerEl.innerHTML = `
        <img src="./assets/img/jsmdevs.svg" alt="" class="logo">
        <ul class="footer__menu">
            <li class="footer__menu-link"><a href="/index.html"><img src="./assets/img/icons/home.svg" alt=""> Home</a></li>
            <li class="footer__menu-link"><a href="/servicios.html"><img src="./assets/img/icons/user.svg" alt="" class="link-icon"> Servicios</a></li>
            <li class="footer__menu-link"><a href="/contacto.html"><img src="./assets/img/icons/phone.svg" alt="" class="link-icon"> Contacto</a></li>
        </ul>
        <ul class="footer__social">
            <li class="footer__social-link"><a href="./"><img class="social-icon" src="./assets/img/icons/linkedin-svgrepo-com.svg" alt=""></a></li>
            <li class="footer__social-link"><a href=""><img class="social-icon" src="./assets/img/icons/github-svgrepo-com.svg" alt=""></a></li>
            <li class="footer__social-link"><a href=""><img class="social-icon" src="./assets/img/icons/x.svg" alt=""></a></li>
        </ul>
        <p class="footer__copyright">©2025 - https://www.jsmdevs.com</p>
    `
}

footerComponent();
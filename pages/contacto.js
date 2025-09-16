function footerComponent(){
    const footerEl = document.querySelector(".contacto");

    footerEl.innerHTML = `
        <h2 class="contacto__title">Escribime</h2>
        <form class="form">
            <div class="form__field nombre-input-container">
                <label class="form__field-label" for="">Nombre</label>
                <input class="form__field-input" placeholder="Tu nombre" type="text">
            </div>
            <div class="form__field email-input-container">
                <label class="form__field-label" type="name" for="">Email</label>
                <input class="form__field-input" placeholder="tu@maiil.com" type="email">
            </div>
            <div class="form__field text-input-container">
                <label class="form__field-label" for="">Mensaje</label>
                <textarea class="form__field-textarea" name="" id=""></textarea>
            </div>
            <button class="btn-form">Enviar</button>
        </form>
    `;
}

footerComponent();
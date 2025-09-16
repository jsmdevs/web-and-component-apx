async function portfolioComponent() {
    const trabajosEl = document.querySelector('.cards__mis-trabajos');

    const res = await fetch("https://cdn.contentful.com/spaces/bk3sl8oxgphj/environments/master/entries?access_token=iTVGJbHtigeeeYfWHFxV9uSRQK2-Hb8B4aUJZBK0fyY");
    const data = await res.json();

    const trabajos = data.items.filter((item) => { return item.sys.contentType.sys.id == "trabajos" });

    const trabajosFilter = trabajos.map((item) => {
        let img = data.includes.Asset.find((e) => { return item.fields.imgTrabajo.sys.id === e.sys.id });
        img = img.fields.file.url;
        return ({
            title: item.fields.title,
            text: item.fields.text,
            img: `https:${img}`
        });
    });

    trabajosFilter.forEach(element => {
        const div = document.createElement("div");
        div.innerHTML = `
            <img class="card__img" src="${element.img}" alt="Img-card">
                <h3 class="card__title">${element.title}</h3>
                <p class="card__text">${element.text}</p>
        `
        div.classList.add("card");

        trabajosEl.appendChild(div);
        
    });
};

portfolioComponent();
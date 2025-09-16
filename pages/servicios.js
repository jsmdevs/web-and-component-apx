async function getServicios() {

    const res = await fetch("https://cdn.contentful.com/spaces/bk3sl8oxgphj/environments/master/entries?access_token=iTVGJbHtigeeeYfWHFxV9uSRQK2-Hb8B4aUJZBK0fyY");
    const data = await res.json();

    const servicios = data.items.filter((item) => { return item.sys.contentType.sys.id == "servicios" });

    const serviciosFilter = servicios.map((item) => {
        let img = data.includes.Asset.find((e) => { return item.fields.imgServicio.sys.id === e.sys.id });
        img = img.fields.file.url;
        return ({
            title: item.fields.title,
            text: item.fields.text,
            img: `https:${img}`
        });
    });

    return serviciosFilter;
};

async function main() {
    const arrayServicios = await getServicios();

    const serviciosEl = document.querySelector(".mis-servicios__cards");

    
    arrayServicios.forEach(element => {
        const div = document.createElement("div");

        div.innerHTML = `
                <img class="card__img" src="${element.img}">
                <h3 class="card__title">${element.title}</h3>
                <p class="card__text">${element.text}</p>
        `

        div.classList.add("card");
        serviciosEl.appendChild(div)
    })

    // console.log(arrayServicios)




}

main();
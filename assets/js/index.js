async function getServicios(){
    
    const res = await fetch("https://cdn.contentful.com/spaces/bk3sl8oxgphj/environments/master/entries?access_token=iTVGJbHtigeeeYfWHFxV9uSRQK2-Hb8B4aUJZBK0fyY");
    const data = await res.json();

    // const trabajos = data.items.filter((item) => {return item.sys.contentType.sys.id == "trabajos"});
    // const welcome = data.items.filter((item) => {return item.sys.contentType.sys.id == "welcome"});
    const servicios = data.items.filter((item) => {return item.sys.contentType.sys.id == "servicios"});

    const serviciosFilter = servicios.map((item) => {
        let img = data.includes.Asset.find((e) => {return item.fields.imgServicio.sys.id === e.sys.id});
        img = img.fields.file.url;
        return({
            title: item.fields.title,
            text: item.fields.text,
            img: `https:${img}`
        });
    });

    return serviciosFilter;
};

function main() {
    getServicios();

}

main();
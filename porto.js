let tugasPondok = document.getElementById("tugas-pondok")
//projek
let project = [
    {
        title:"Kalkulator emas zakat",
        description:"Ini adalah salah satu projek pembelajaran saya ",
        Image: "./image/zktems.jpg",
        link:"https://github.com/gibranmaulana171-png/kalkulator-emas.git"
    },

    {
        title:"Kalkulator biasa",
        description:"Dan ini juga salah satu tugas saya ketika pertama kali membuat kalkulator",
        Image:"./image/kal.jpg",
        link:"https://github.com/gibranmaulana171-png/kalkulator-biasa.git"
    },

    {
        title:"Lampu merah",
        description:"Ini juga merupakan tugas yang menyenangkan",
        Image:"./image/merah.jpg",
        link: "https://github.com/gibranmaulana171-png/lampu-merah.git"
    }

]

for(let i = 0; i < project.length; i++) {
    let projectBaru = project[i];


    let card = document.createElement("div");
    card.className = "poker";
    card.style.backgroundColor ="black";
    card.style.boxShadow ="25px";
    card.style.display = "flex";
    card.style.justifyContent ="space-evenly";
    card.style.alignItems ="center";
    card.style.flexDirection = "column";
    card.style.width = "300px";
    card.style.marginTop = "15px";
    card.style.borderRadius = "15px";
    
    
    

    let title = document.createElement("h2");
    title.textContent = projectBaru.title;


    let Image = document.createElement("img");
    Image.src = projectBaru.Image
    Image.alt = projectBaru.title
    Image.style.width ="150px";
    

    let description = document.createElement("p");
    description.textContent = projectBaru.description
    description.style.color = "white";
    description.style.textAlign = "center";


    let link = document.createElement("a")
    link.href = projectBaru.link
    link.textContent = "projectBaru";
    link.style.textDecoration = "none";
    link.style.margin = "bottom";
    link.style.color = "white";


    card.appendChild(title),
    card.appendChild(Image),
    card.appendChild(description);
    card.appendChild(link)

    tugasPondok.appendChild(card)
}

// buat tombol toogle
const themeKey = "theme"

window.onload = function () {
    let body = document.body
    let tombol = document.getElementById("ubah-warna")

    function setMode (mode){
        if (mode === "dark") {
            body.classList.add("dark")
            localStorage.setItem(themeKey, "dark")

        } else {
            body.classList.remove("dark")
            localStorage.setItem(themeKey, "ligth")
        }
    };

    tombol.addEventListener("click", function (){
        const isDark = body.classList.contains("dark");

        if (isDark) {
            setMode("ligth");
        } else {
            setMode("dark")
        }
    });

    const mode = localStorage.getItem(themeKey)
    if ( mode === "dark") {
        setMode("dark")
    } else {
        setMode("ligth")
    }
};


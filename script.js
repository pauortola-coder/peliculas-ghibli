const tarjeta = document.getElementById("peliculas");
const buscador = document.getElementById("buscador");
const contenedorFavoritas = document.getElementById("favoritas");
const url = "https://ghibliapi.vercel.app/films";

let todasLasPeliculas = [];
let favoritas = JSON.parse(localStorage.getItem("favoritas")) || [];

function crearCard(pelicula, esFavorita) {
    const boton = esFavorita
        ? `<button onclick="eliminarFavorita('${pelicula.id}')">Quitar</button>`
        : `<button onclick="guardarFavorita('${pelicula.id}')">Favorita</button>`;

    return `
        <div class="card">
            <img src="${pelicula.image}" class="card-img-top" alt="${pelicula.title}">
            <div class="card-body">
                <h5 class="card-title">${pelicula.title}</h5>
                <p class="card-text">Director: ${pelicula.director}</p>
                <p class="card-text">Año: ${pelicula.release_date}</p>
                <p class="card-text">Puntuación: ${pelicula.rt_score}</p>
                ${boton}
            </div>
        </div>
    `;
}

function mostrarFavoritas() {
    contenedorFavoritas.innerHTML = favoritas.length === 0
        ? "<p>No hay favoritas guardadas.</p>"
        : favoritas.map(p => crearCard(p, true)).join("");
}

function guardarFavorita(id) {
    const pelicula = todasLasPeliculas.find(p => p.id === id);
    if (!pelicula || favoritas.some(p => p.id === id)) return;
    favoritas.push(pelicula);
    localStorage.setItem("favoritas", JSON.stringify(favoritas));
    mostrarFavoritas();
}

function eliminarFavorita(id) {
    favoritas = favoritas.filter(p => p.id !== id);
    localStorage.setItem("favoritas", JSON.stringify(favoritas));
    mostrarFavoritas();
}

function mostrarPeliculas(lista) {
    tarjeta.innerHTML = lista.length === 0
        ? "<p>No se encontraron películas.</p>"
        : lista.map(p => crearCard(p, false)).join("");
}

fetch(url)
    .then(r => r.json())
    .then(datos => {
        todasLasPeliculas = datos;
        mostrarPeliculas(todasLasPeliculas);
    });

buscador.addEventListener("input", () => {
    const termino = buscador.value.toLowerCase().trim();
    mostrarPeliculas(todasLasPeliculas.filter(p => p.title.toLowerCase().includes(termino)));
});

mostrarFavoritas();

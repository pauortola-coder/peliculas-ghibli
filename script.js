const tarjeta = document.getElementById("peliculas");
const buscador = document.getElementById("buscador");
const url = "https://ghibliapi.vercel.app/films";

let todasLasPeliculas = [];

function mostrarPeliculas(lista) {
    tarjeta.innerHTML = "";

    if (lista.length === 0) {
        tarjeta.innerHTML = "<p id='sin-resultados'>No se encontraron películas.</p>";
        return;
    }

    lista.forEach(pelicula => {
        tarjeta.innerHTML += `
            <div class="card">
                <img src="${pelicula.image}" class="card-img-top" alt="${pelicula.title}">
                <div class="card-body">
                    <h5 class="card-title">${pelicula.title}</h5>
                    <p class="card-text">Director: ${pelicula.director}</p>
                    <p class="card-text">Año de estreno: ${pelicula.release_date}</p>
                    <p class="card-text">Puntuación: ${pelicula.rt_score}</p>
                </div>
            </div>
        `;
    });
}

function cargarPeliculas() {
    fetch(url)
        .then(respuesta => respuesta.json())
        .then(datos => {
            todasLasPeliculas = datos;
            mostrarPeliculas(todasLasPeliculas);
        })
        .catch(error => {
            console.error("Error al cargar las películas:", error);
            tarjeta.innerHTML = "<p>No se pudieron cargar las películas.</p>";
        });
}

buscador.addEventListener("input", () => {
    const termino = buscador.value.toLowerCase().trim();
    const filtradas = todasLasPeliculas.filter(pelicula =>
        pelicula.title.toLowerCase().includes(termino)
    );
    mostrarPeliculas(filtradas);
});

cargarPeliculas();

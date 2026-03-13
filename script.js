const misCanciones = [
    { titulo: "Time to Pretend", artista: "MGMT", archivo: "01 MGMT - Time to Pretend.mp3", color: "#1a472a", portada: "https://upload.wikimedia.org/wikipedia/en/1/1b/MGMT_-_Oracular_Spectacular.png" },
    { titulo: "Lady (Hear Me Tonight)", artista: "Modjo", archivo: "03 Modjo - Lady (Hear Me Tonight).mp3", color: "#471a1a", portada: "https://upload.wikimedia.org/wikipedia/en/f/f1/Modjo_-_Lady.jpg" },
    { titulo: "Black Hole Sun", artista: "Soundgarden", archivo: "07 Soundgarden - Black Hole Sun.mp3", color: "#1a2a47", portada: "https://upload.wikimedia.org/wikipedia/en/3/3a/Soundgarden_-_Superunknown.png" }
];

let indice = 0;
let esAleatorio = false;
// Cargar favoritos del almacenamiento del navegador o empezar vacío
let favoritos = JSON.parse(localStorage.getItem('misFavs')) || [];

const audio = document.getElementById('audio-player');
const playPauseBtn = document.getElementById('play-pause-btn');
const progress = document.getElementById('progress-bar');
const progressContainer = document.getElementById('progress-container');
const shuffleBtn = document.getElementById('shuffle-btn');
const titleTag = document.getElementById('track-title');
const artistTag = document.getElementById('track-artist');
const coverTag = document.getElementById('cover');
const likeBtn = document.getElementById('like-btn');
const favListUI = document.getElementById('favorites-list');

function cargarCancion(idx) {
    indice = idx;
    const cancion = misCanciones[indice];
    audio.src = encodeURI(cancion.archivo);
    titleTag.innerText = cancion.titulo;
    artistTag.innerText = cancion.artista;
    coverTag.src = cancion.portada;
    document.body.style.background = `radial-gradient(circle at center, ${cancion.color} 0%, #000000 100%)`;
    
    actualizarInterfazFavoritos();

    const items = document.querySelectorAll('#playlist li');
    items.forEach((item, i) => {
        if(i === idx) item.classList.add('active-song');
        else item.classList.remove('active-song');
    });
}

function actualizarInterfazFavoritos() {
    const cancionActual = misCanciones[indice].titulo;
    const esFavorita = favoritos.some(f => f.titulo === cancionActual);
    
    likeBtn.innerText = esFavorita ? "❤️" : "♡";
    likeBtn.classList.toggle('liked', esFavorita);

    favListUI.innerHTML = "";
    favoritos.forEach(fav => {
        const li = document.createElement('li');
        li.innerText = `♥ ${fav.titulo}`;
        favListUI.appendChild(li);
    });
}

likeBtn.onclick = () => {
    const cancionActual = misCanciones[indice];
    const indexFav = favoritos.findIndex(f => f.titulo === cancionActual.titulo);
    
    if (indexFav === -1) {
        favoritos.push(cancionActual);
    } else {
        favoritos.splice(indexFav, 1);
    }
    
    localStorage.setItem('misFavs', JSON.stringify(favoritos));
    actualizarInterfazFavoritos();
};

function crearPlaylist() {
    const lista = document.getElementById('playlist');
    misCanciones.forEach((c, i) => {
        const li = document.createElement('li');
        li.innerText = `${i + 1}. ${c.titulo}`;
        li.onclick = () => { cargarCancion(i); audio.play(); playPauseBtn.innerText = "⏸"; };
        lista.appendChild(li);
    });
}

playPauseBtn.onclick = () => {
    if (audio.paused) { audio.play(); playPauseBtn.innerText = "⏸"; }
    else { audio.pause(); playPauseBtn.innerText = "▶"; }
};

document.getElementById('next-btn').onclick = () => {
    indice = esAleatorio ? Math.floor(Math.random() * misCanciones.length) : (indice + 1) % misCanciones.length;
    cargarCancion(indice); audio.play(); playPauseBtn.innerText = "⏸";
};

document.getElementById('prev-btn').onclick = () => {
    indice = (indice - 1 + misCanciones.length) % misCanciones.length;
    cargarCancion(indice); audio.play(); playPauseBtn.innerText = "⏸";
};

shuffleBtn.onclick = () => { esAleatorio = !esAleatorio; shuffleBtn.classList.toggle('active'); };

audio.ontimeupdate = (e) => {
    const { duration, currentTime } = e.srcElement;
    progress.style.width = `${(currentTime / duration) * 100}%`;
    document.getElementById('current-time').innerText = formatTime(currentTime);
    if (duration) document.getElementById('duration').innerText = formatTime(duration);
};

progressContainer.onclick = (e) => {
    audio.currentTime = (e.offsetX / progressContainer.clientWidth) * audio.duration;
};

function formatTime(s) {
    const m = Math.floor(s / 60);
    const seg = Math.floor(s % 60);
    return `${m}:${seg < 10 ? '0' : ''}${seg}`;
}

crearPlaylist();
cargarCancion(0);
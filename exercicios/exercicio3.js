function Musica(titulo, artista, album) {
    this.titulo = titulo;
    this.artista = artista;
    this.album = album;
}

const musica1 = new Musica('Delulu', 'KiiiKiii', 'Debut');
const musica2 = new Musica('404 (New Era)', 'KiiiKiii', 'Debut');

console.log(`${musica2.artista} acaba de lançar a música ${musica2.titulo} do álbum ${musica2.album}`);
console.log(`${musica1.artista} acaba de lançar a música ${musica1.titulo} do álbum ${musica1.album}`);

musica1.album = 'Delulu Pack';
musica2.album = 'Delulu Pack';

console.log(`${musica2.artista} acaba de lançar a música ${musica2.titulo} do álbum ${musica2.album}`);
console.log(`${musica1.artista} acaba de lançar a música ${musica1.titulo} do álbum ${musica1.album}`);

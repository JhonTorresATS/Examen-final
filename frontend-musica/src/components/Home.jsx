import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import Navbar from './Navbar';
import './Home.css';

    const Home = () => {
    const [artists, setArtists] = useState([]);
    const [albums, setAlbums] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
        try {
            const [artistsRes, albumsRes] = await Promise.all([
            api.get('/api/artists/'),
            api.get('/api/albums/')
            ]);
            setArtists(artistsRes.data.slice(-4).reverse());
            setAlbums(albumsRes.data.slice(-4).reverse());
            setLoading(false);
        } catch (error) {
            console.error('Error al cargar datos:', error);
            setLoading(false);
        }
        };
        fetchData();
    }, []);

    if (loading) {
        return (
        <>
            <Navbar />
            <div className="home-container" style={{ textAlign: 'center', marginTop: '4rem' }}>
            Cargando...
            </div>
        </>
        );
    }

    return (
        <>
        <Navbar />
        <div className="home-container">
            <div className="home-header">
            <h1>Music Catalog</h1>
            <p>Explora nuestros artistas y álbumes destacados</p>
            </div>

            {/* Artistas */}
            <div className="home-section">
            <h2>Artistas Recientes</h2>
            {artists.length === 0 ? (
                <div className="home-empty">No hay artistas aún. ¡Agrega uno!</div>
            ) : (
                <div className="home-grid">
                {artists.map((artist) => (
                    <div className="home-card" key={artist.id}>
                    {artist.picture && (
                        <img
                        className="home-card-image"
                        src={`http://127.0.0.1:8000/media/${artist.picture}`}
                        alt={artist.name}
                        />
                    )}
                    <div className="home-card-title">{artist.name}</div>
                    <div className="home-card-chips">
                        <span className="home-chip">{artist.genre}</span>
                        <span className="home-chip-secondary">{artist.country}</span>
                    </div>
                    <Link to={`/artists/edit/${artist.id}`} className="home-card-button">
                        Ver detalles
                    </Link>
                    </div>
                ))}
                </div>
            )}
            </div>

            {/* Álbumes */}
            <div className="home-section">
            <h2>Álbumes Recientes</h2>
            {albums.length === 0 ? (
                <div className="home-empty">No hay álbumes aún. ¡Agrega uno!</div>
            ) : (
                <div className="home-grid">
                {albums.map((album) => (
                    <div className="home-card" key={album.id}>
                    {album.picture && (
                        <img
                        className="home-card-image"
                        src={`http://127.0.0.1:8000/media/${album.picture}`}
                        alt={album.title}
                        />
                    )}
                    <div className="home-card-title">{album.title}</div>
                    <div className="home-card-chips">
                        <span className="home-chip">{album.genre}</span>
                        <span className="home-chip-secondary">{album.release_date}</span>
                    </div>
                    <div style={{ color: '#aaa', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                        Artista: {album.artist_name || album.artist}
                    </div>
                    <Link to={`/albums/edit/${album.id}`} className="home-card-button">
                        Ver detalles
                    </Link>
                    </div>
                ))}
                </div>
            )}
            </div>
        </div>
        </>
    );
    };

export default Home;
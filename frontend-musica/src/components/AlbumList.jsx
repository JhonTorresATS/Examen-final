import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { Container, Typography, Button, IconButton, Chip, CircularProgress, Box } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import Navbar from './Navbar';
import './AlbumList.css';

    const AlbumList = () => {
    const [albums, setAlbums] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchAlbums();
    }, []);

    const fetchAlbums = async () => {
        try {
        const response = await api.get('/api/albums/');
        setAlbums(response.data);
        setLoading(false);
        } catch (error) {
        console.error('Error al obtener álbumes:', error);
        setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('¿Estás seguro de eliminar este álbum?')) {
        try {
            await api.delete(`/api/albums/${id}/`);
            fetchAlbums();
        } catch (error) {
            console.error('Error al eliminar:', error);
            alert('No se pudo eliminar el álbum');
        }
        }
    };

    if (loading) {
        return (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <CircularProgress />
        </Box>
        );
    }

    return (
        <>
        <Navbar />
        <Container maxWidth="lg" className="album-list-container">
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
            <Typography variant="h4" className="album-list-title">
                Lista de Álbumes
            </Typography>
            <Button 
                variant="contained" 
                className="new-album-btn"
                onClick={() => navigate('/albums/new')}
            >
                Nuevo Álbum
            </Button>
            </Box>

            {albums.length === 0 ? (
            <Typography variant="body1" sx={{ textAlign: 'center', mt: 4, color: '#888' }}>
                No hay álbumes aún. ¡Agrega uno!
            </Typography>
            ) : (
            <div className="album-grid">
                {albums.map((album) => (
                <div key={album.id} className="album-card">
                    <div className="album-card-content">
                    {album.picture && (
                        <img
                        src={`http://127.0.0.1:8000/media/${album.picture}`}
                        alt={album.title}
                        className="album-card-image"
                        />
                    )}
                    <h3 className="album-title">{album.title}</h3>
                    <div className="album-chips">
                        <Chip label={`🎵 ${album.genre}`} size="small" sx={{ backgroundColor: '#1976d2', color: 'white' }} />
                        <Chip label={`📅 ${album.release_date}`} size="small" sx={{ backgroundColor: '#333', color: 'white' }} />
                    </div>
                        Artista: {album.artist_name}  {/* 👈 CAMBIA A artist_name */}
                    <div className="album-actions">
                        <IconButton onClick={() => navigate(`/albums/edit/${album.id}`)} sx={{ color: '#1976d2' }}>
                        <EditIcon />
                        </IconButton>
                        <IconButton onClick={() => handleDelete(album.id)} sx={{ color: '#f44336' }}>
                        <DeleteIcon />
                        </IconButton>
                    </div>
                    </div>
                </div>
                ))}
            </div>
            )}
        </Container>
        </>
    );
    };

export default AlbumList;
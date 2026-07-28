import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { Container, Typography, Button, IconButton, Chip, CircularProgress, Box } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import Navbar from './Navbar';
import './ArtistList.css';

    const ArtistList = () => {
    const [artists, setArtists] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchArtists();
    }, []);

    const fetchArtists = async () => {
        try {
        const response = await api.get('/api/artists/');
        setArtists(response.data);
        setLoading(false);
        } catch (error) {
        console.error('Error al obtener artistas:', error);
        setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('¿Estás seguro de eliminar este artista?')) {
        try {
            await api.delete(`/api/artists/${id}/`);
            fetchArtists();
        } catch (error) {
            console.error('Error al eliminar:', error);
            alert('No se pudo eliminar el artista');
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
        <Container maxWidth="lg" className="artist-list-container">
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
            <Typography variant="h4" className="artist-list-title">
                Lista de Artistas
            </Typography>
            <Button 
                variant="contained" 
                className="new-artist-btn"
                onClick={() => navigate('/artists/new')}
            >
                Nuevo Artista
            </Button>
            </Box>

            {artists.length === 0 ? (
            <Typography variant="body1" sx={{ textAlign: 'center', mt: 4, color: '#888' }}>
                No hay artistas aún. ¡Agrega uno!
            </Typography>
            ) : (
            <div className="artist-grid">
                {artists.map((artist) => (
                <div key={artist.id} className="artist-card">
                    <div className="artist-card-content">
                    {artist.picture && (
                        <img
                        src={`http://127.0.0.1:8000/media/${artist.picture}`}
                        alt={artist.name}
                        className="artist-card-image"
                        />
                    )}
                    <h3 className="artist-name">{artist.name}</h3>
                    <div className="artist-chips">
                        <Chip label={`🎸 ${artist.genre}`} size="small" sx={{ backgroundColor: '#1976d2', color: 'white' }} />
                        <Chip label={`🌍 ${artist.country}`} size="small" sx={{ backgroundColor: '#333', color: 'white' }} />
                    </div>
                    <p className="artist-bio">{artist.bio}</p>
                    <div className="artist-actions">
                        <IconButton onClick={() => navigate(`/artists/edit/${artist.id}`)} sx={{ color: '#1976d2' }}>
                        <EditIcon />
                        </IconButton>
                        <IconButton onClick={() => handleDelete(artist.id)} sx={{ color: '#f44336' }}>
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

export default ArtistList;
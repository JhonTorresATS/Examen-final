import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import { TextField, Button, Container, Typography, Box, Paper, MenuItem, Select, FormControl, InputLabel } from '@mui/material';
import Navbar from './Navbar';
import './AlbumForm.css';

    const AlbumForm = () => {
    const [title, setTitle] = useState('');
    const [genre, setGenre] = useState('');
    const [releaseDate, setReleaseDate] = useState('');
    const [picture, setPicture] = useState('');
    const [artist, setArtist] = useState('');
    const [artists, setArtists] = useState([]);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { id } = useParams();
    const isEdit = Boolean(id);

    // Función para convertir imagen a base64
    const convertToBase64 = (file) => {
        return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        });
    };

    useEffect(() => {
        const fetchArtists = async () => {
        try {
            const response = await api.get('/api/artists/');
            setArtists(response.data);
        } catch (error) {
            console.error('Error al cargar artistas:', error);
        }
        };
        fetchArtists();
    }, []);

    useEffect(() => {
        if (isEdit) {
        const fetchAlbum = async () => {
            try {
            const response = await api.get(`/api/albums/${id}/`);
            setTitle(response.data.title);
            setGenre(response.data.genre);
            setReleaseDate(response.data.release_date);
            setArtist(response.data.artist);
            // No cargamos la imagen en base64
            } catch (error) {
            console.error('Error al cargar álbum:', error);
            }
        };
        fetchAlbum();
        }
    }, [id, isEdit]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
        const data = { title, genre, release_date: releaseDate, artist };
        if (picture) {
            data.picture = picture;
        }

        if (isEdit) {
            await api.put(`/api/albums/${id}/`, data);
        } else {
            await api.post('/api/albums/', data);
        }
        navigate('/albums');
        } catch (error) {
        console.error('Error al guardar álbum:', error);
        alert('Error al guardar el álbum');
        } finally {
        setLoading(false);
        }
    };

    return (
        <>
        <Navbar />
        <Container maxWidth="sm">
            <Paper elevation={3} sx={{ p: 4, mt: 4 }}>
            <Typography variant="h4" gutterBottom>
                {isEdit ? 'Editar Álbum' : 'Nuevo Álbum'}
            </Typography>
            <form onSubmit={handleSubmit}>
                <TextField
                label="Título"
                fullWidth
                margin="normal"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                />
                <TextField
                label="Género"
                fullWidth
                margin="normal"
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                required
                />
                <TextField
                label="Fecha de lanzamiento"
                type="date"
                fullWidth
                margin="normal"
                value={releaseDate}
                onChange={(e) => setReleaseDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
                required
                />
                <FormControl fullWidth margin="normal" required>
                <InputLabel>Artista</InputLabel>
                <Select
                    value={artist}
                    onChange={(e) => setArtist(e.target.value)}
                    label="Artista"
                >
                    {artists.map((a) => (
                    <MenuItem key={a.id} value={a.id}>
                        {a.name}
                    </MenuItem>
                    ))}
                </Select>
                </FormControl>
                <input
                accept="image/*"
                type="file"
                onChange={async (e) => {
                    const file = e.target.files[0];
                    if (file) {
                    const base64 = await convertToBase64(file);
                    setPicture(base64);
                    }
                }}
                style={{ marginTop: '16px', display: 'block' }}
                />
                <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{ mt: 3 }}
                disabled={loading}
                >
                {loading ? 'Guardando...' : (isEdit ? 'Actualizar' : 'Crear')}
                </Button>
            </form>
            </Paper>
        </Container>
        </>
    );
    };

export default AlbumForm;
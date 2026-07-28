import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import { TextField, Button, Container, Typography, Box, Paper } from '@mui/material';
import Navbar from './Navbar';
import './ArtistForm.css';

    const ArtistForm = () => {
    const [name, setName] = useState('');
    const [genre, setGenre] = useState('');
    const [country, setCountry] = useState('');
    const [bio, setBio] = useState('');
    const [picture, setPicture] = useState('');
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
        if (isEdit) {
        const fetchArtist = async () => {
            try {
            const response = await api.get(`/api/artists/${id}/`);
            setName(response.data.name);
            setGenre(response.data.genre);
            setCountry(response.data.country);
            setBio(response.data.bio);
            // No cargamos la imagen en base64, solo mostramos la actual
            } catch (error) {
            console.error('Error al cargar artista:', error);
            }
        };
        fetchArtist();
        }
    }, [id, isEdit]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
        const data = { name, genre, country, bio };
        if (picture) {
            data.picture = picture; // Ya es base64
        }

        if (isEdit) {
            await api.put(`/api/artists/${id}/`, data);
        } else {
            await api.post('/api/artists/', data);
        }
        navigate('/artists');
        } catch (error) {
        console.error('Error al guardar artista:', error);
        alert('Error al guardar el artista');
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
                {isEdit ? 'Editar Artista' : 'Nuevo Artista'}
            </Typography>
            <form onSubmit={handleSubmit}>
                <TextField
                label="Nombre"
                fullWidth
                margin="normal"
                value={name}
                onChange={(e) => setName(e.target.value)}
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
                label="País"
                fullWidth
                margin="normal"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                required
                />
                <TextField
                label="Biografía"
                fullWidth
                margin="normal"
                multiline
                rows={4}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                />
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

export default ArtistForm;
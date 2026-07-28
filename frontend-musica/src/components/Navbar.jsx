import { AppBar, Toolbar, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

    const Navbar = () => {
    const navigate = useNavigate();
    const { logout } = useAuth();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <AppBar position="static" sx={{ backgroundColor: '#0d0d0d' }}>
        <Toolbar>
            <Box sx={{ display: 'flex', gap: 2 }}>
            <Button color="inherit" onClick={() => navigate('/')}>
                Inicio
            </Button>
            <Button color="inherit" onClick={() => navigate('/artists')}>
                Artistas
            </Button>
            <Button color="inherit" onClick={() => navigate('/albums')}>
                Álbumes
            </Button>
            </Box>
            <Box sx={{ flexGrow: 1 }} />
            <Button color="inherit" onClick={handleLogout}>
            Cerrar Sesión
            </Button>
        </Toolbar>
        </AppBar>
    );
    };

export default Navbar;
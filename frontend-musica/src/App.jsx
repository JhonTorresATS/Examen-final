import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './components/Login';
import Home from './components/Home';
import ArtistList from './components/ArtistList';
import ArtistForm from './components/ArtistForm';
import AlbumList from './components/AlbumList';
import AlbumForm from './components/AlbumForm';

const ProtectedRoute = ({ children }) => {
  const { token } = useAuth();
  return token ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          } />
          <Route path="/artists" element={
            <ProtectedRoute>
              <ArtistList />
            </ProtectedRoute>
          } />
          <Route path="/artists/new" element={
            <ProtectedRoute>
              <ArtistForm />
            </ProtectedRoute>
          } />
          <Route path="/artists/edit/:id" element={
            <ProtectedRoute>
              <ArtistForm />
            </ProtectedRoute>
          } />
          <Route path="/albums" element={
            <ProtectedRoute>
              <AlbumList />
            </ProtectedRoute>
          } />
          <Route path="/albums/new" element={
            <ProtectedRoute>
              <AlbumForm />
            </ProtectedRoute>
          } />
          <Route path="/albums/edit/:id" element={
            <ProtectedRoute>
              <AlbumForm />
            </ProtectedRoute>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
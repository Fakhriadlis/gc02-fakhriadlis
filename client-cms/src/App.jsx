import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import Login from './views/Login';
import AdminDashboard from './views/AdminDashboard';
import Register from './views/Register';
import ListEntitasKedua from './views/ListEntitasKedua';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');

  return (
    <Router>
      <Routes>
      
        <Route 
          path="/login" 
          element={!token ? <Login setToken={setToken} /> : <Navigate to="/admin" />} 
        />

        <Route 
  path="/admin" 
  element={token ? <AdminDashboard setToken={setToken} /> : <Navigate to="/login" />} 
/>

   
        <Route 
          path="/entitas-kedua" 
          element={token ? <ListEntitasKedua /> : <Navigate to="/login" />} 
        />


        <Route 
          path="/register-staff" 
          element={token ? <Register /> : <Navigate to="/login" />} 
        />

     
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}
export default App;
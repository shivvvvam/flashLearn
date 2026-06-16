import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import 'bootstrap-icons/font/bootstrap-icons.css';

import Header from './components/Header';
import Footer from './components/Footer';
import AppRoutes from './AppRoutes';
import { AuthProvider } from './context/AuthContext';

const App = () => (
  <AuthProvider>
    <Router>
      <Header />
      <AppRoutes />
      <Footer />
    </Router>
  </AuthProvider>
);

export default App;

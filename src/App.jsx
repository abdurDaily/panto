import React from 'react';
import Footer from './components/footer/Footer';
import Navbar from './components/header/Navbar';
import { Outlet } from 'react-router';
const App = () => {
  return (
    <div>
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  );
};

export default App;
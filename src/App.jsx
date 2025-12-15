import { Routes, Route } from 'react-router-dom';
import { Online, Offline } from 'react-detect-offline';
import Product from './pages/Product';
import ProductDetails from './pages/ProductDetails';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import About from './components/About';
import Contact from './components/Contact';
import NotFound from './components/NotFound';

function App() {
  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <Online>
          <Routes>
            <Route path="/" element={<Product />} />
            <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Online>
        <Offline>
          <div className="d-flex justify-content-center align-items-center vh-100">
            <div className="alert alert-danger text-center p-4">
              You are offline. Please check your internet connection.
            </div>
          </div>
        </Offline>
      </div>
      <Footer />
    </>
  );
}

export default App;
import { useState, useEffect } from 'react';
import axios from 'axios';
import { ProductsManagement } from '../../components/ProductsManagement';
import { Spinner } from '../../components/Spinner';
import { Error } from '../../components/Error';

const AdminProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('/api/products')
      .then(response => {
        setProducts(response.data);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <Spinner />;
  if (error) return <Error message="Failed to load products." />;

  return <ProductsManagement products={products} />;
};

export default AdminProductsPage;
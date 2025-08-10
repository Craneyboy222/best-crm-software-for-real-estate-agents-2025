import { useState, useEffect } from 'react';
import axios from 'axios';
import { OrdersManagement } from '../../components/OrdersManagement';
import { Spinner } from '../../components/Spinner';
import { Error } from '../../components/Error';

const AdminOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('/api/orders')
      .then(response => {
        setOrders(response.data);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <Spinner />;
  if (error) return <Error message="Failed to load orders." />;

  return <OrdersManagement orders={orders} />;
};

export default AdminOrdersPage;
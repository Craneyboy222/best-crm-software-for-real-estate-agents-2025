import { useState, useEffect } from 'react';
import axios from 'axios';
import { UsersManagement } from '../../components/UsersManagement';
import { Spinner } from '../../components/Spinner';
import { Error } from '../../components/Error';

const AdminUsersPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('/api/users')
      .then(response => {
        setUsers(response.data);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <Spinner />;
  if (error) return <Error message="Failed to load users." />;

  return <UsersManagement users={users} />;
};

export default AdminUsersPage;
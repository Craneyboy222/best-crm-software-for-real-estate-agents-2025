import { useState, useEffect } from 'react';
import axios from 'axios';
import { AnalyticsDashboard } from '../../components/AnalyticsDashboard';
import { Spinner } from '../../components/Spinner';
import { Error } from '../../components/Error';

const AdminAnalyticsPage = () => {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('/api/analytics')
      .then(response => {
        setAnalyticsData(response.data);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <Spinner />;
  if (error) return <Error message="Failed to load analytics data." />;

  return <AnalyticsDashboard data={analyticsData} />;
};

export default AdminAnalyticsPage;
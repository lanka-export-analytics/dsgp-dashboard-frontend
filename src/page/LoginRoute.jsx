import { useNavigate } from 'react-router-dom';
import LoginPage from './LoginPage';

export default function LoginRoute() {
  const navigate = useNavigate();
  const goToDashboard = () => navigate('/dashboard', { replace: true });

  return <LoginPage onLogin={goToDashboard} />;
}

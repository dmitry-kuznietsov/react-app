import { Button } from '@/components/Button';
import cls from '@/components/Header/Header.module.css';
import ReacrLogo from '@/assets/react.svg';
import { useNavigate } from 'react-router-dom';

export const Header = () => {
  const navigate = useNavigate();

  return (
    <header className={cls.header}>
      <p onClick={() => navigate('/')}>
        <img src={ReacrLogo} alt="Google Logo" />
        <span>ReactCards</span>
      </p>

      <div className={cls.headerButtons}>
        <Button onClick={() => navigate('/addquestion')}>Add</Button>
        <Button>Login</Button>
      </div>
    </header>
  );
};

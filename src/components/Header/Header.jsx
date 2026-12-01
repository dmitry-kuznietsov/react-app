import { Button } from '@/components/Button';
import cls from '@/components/Header/Header.module.css';
import ReacrLogo from '@/assets/react.svg';

export const Header = () => {
  return (
    <header className={cls.header}>
      <p>
        <img src={ReacrLogo} alt="Google Logo" />
        <span>ReactCards</span>
      </p>

      <div className={cls.headerButtons}>
        <Button>Add</Button>
        <Button>Login</Button>
      </div>
    </header>
  );
};

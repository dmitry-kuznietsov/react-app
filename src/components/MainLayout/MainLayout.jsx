import cls from '@/components/MainLayout/MainLayout.module.css';
import { Header } from '@/components/Header';
import { Outlet } from 'react-router-dom';

export const MainLayout = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div className={cls.mainLayout}>
      <Header />
      <div className={cls.mainWrapper}>
        <main className={cls.main}>
          <Outlet />
        </main>
        <footer className={cls.footer}>
          React Application | {currentYear} <br />
          by Dmitry Ku
        </footer>
      </div>
    </div>
  );
};

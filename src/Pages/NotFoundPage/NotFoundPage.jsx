import { Link } from 'react-router-dom';
import cls from '@/Pages/NotFoundPage/NotFoundPage.module.css';

export const NotFoundPage = () => {
  return (
    <main className={cls.nf}>
      <div className={cls.nfCode} aria-hidden="true">
        <span>4</span>
        <span className={cls.nfZero}>0</span>
        <span>4</span>
      </div>

      <h1 className={cls.nfTitle}>Page not found</h1>
      <p className={cls.nfText}>This page doesn't exist or has been moved.</p>

      <Link to="/" className={cls.nfBtn}>
        Back to home
      </Link>
    </main>
  );
};

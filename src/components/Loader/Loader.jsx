import {} from 'react';
import cls from '@/components/Loader/Loader.module.css';

export const Loader = () => {
  return (
    <div className={cls.backdrop}>
      <span className={cls.loader}></span>
    </div>
  );
};

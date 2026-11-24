import {} from 'react';
import cls from './Button.module.css';

const isPrimary = false;

export const Button = ({ children, onClick }) => {
  return (
    <button className={`${cls.btn} ${isPrimary ? cls.primary : ''}`} onClick={onClick}>
      {children}
    </button>
  );
};

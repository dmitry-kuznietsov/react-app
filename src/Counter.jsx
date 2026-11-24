import { useState } from 'react';
import { Button } from './components/Button/Button';

export const Counter = () => {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
  };

  return <Button onClick={handleClick}>Count is {count}</Button>;
};

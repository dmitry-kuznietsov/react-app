import cls from '@/Pages/HomePage/HomePage.module.css';
import { QuestionCard } from '@/components/QuestionCard';
import { API_URL } from '@/constatns';
import { useState, useEffect } from 'react';

export const HomePage = () => {
  const [questions, setQuestions] = useState([]);

  const getQuestions = async () => {
    try {
      const response = await fetch(`${API_URL}/react`);
      const data = await response.json();
      setQuestions(data);

      console.log('data', data);
    } catch (error) {
      console.error('Error fetching questions:', error);
    }
  };

  useEffect(() => {
    getQuestions();
  }, []);

  return (
    <>
      {questions.map((card, index) => {
        return <QuestionCard card={card} key={index} />;
      })}

      <button onClick={getQuestions}>Get Questions</button>
    </>
  );
};

import cls from '@/Pages/HomePage/HomePage.module.css';
import { API_URL } from '@/constatns';
import { useState, useEffect } from 'react';
import { QuestionCardList } from '@/components/QuestionCardList';
import { Loader } from '@/components/Loader';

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
      <Loader />
      <QuestionCardList cards={questions} />
    </>
  );
};

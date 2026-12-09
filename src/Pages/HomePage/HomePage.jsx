import cls from '@/Pages/HomePage/HomePage.module.css';
import { API_URL } from '@/constatns';
import { useState, useEffect } from 'react';
import { QuestionCardList } from '@/components/QuestionCardList';
import { Loader } from '@/components/Loader';
import { useFetch } from '@/hooks/useFetch';
import { SearchInput } from '@/components/SearchInput';

export const HomePage = () => {
  const [questions, setQuestions] = useState([]);
  const [searchValue, setSearchValue] = useState('');

  const [getQuestions, isLoading, error] = useFetch(async (url) => {
    const response = await fetch(`${API_URL}/${url}`);
    const questions = await response.json();

    setQuestions(questions);
    return questions;
  });

  useEffect(() => {
    getQuestions('react');
  }, []);

  const onSearchValueHandler = (e) => {
    setSearchValue(e.target.value);
  };

  return (
    <>
      <div className={cls.controlsContainer}>
        <SearchInput onChange={onSearchValueHandler} value={searchValue} />
      </div>
      {isLoading && <Loader />}
      {error && <p>Error: {error.message}</p>}
      <QuestionCardList cards={questions} />
    </>
  );
};

//   const getQuestions = async () => {
//     try {
//       setLoading(true);
//       await delayFn(2000);
//       const response = await fetch(`${API_URL}/react`);
//       const data = await response.json();
//       setQuestions(data);

//       console.log('data', data);
//     } catch (error) {
//       console.error('Error fetching questions:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

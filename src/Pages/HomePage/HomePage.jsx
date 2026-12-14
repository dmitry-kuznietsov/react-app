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
  const [sortSelectValue, setSortSelectValue] = useState('');

  const [getQuestions, isLoading, error] = useFetch(async (url) => {
    const response = await fetch(`${API_URL}/${url}`);
    const questions = await response.json();

    setQuestions(questions);
    return questions;
  });

  const cards = questions.filter((questionTitle) => questionTitle.question.toLowerCase().includes(searchValue.toLowerCase()));

  useEffect(() => {
    getQuestions(`react?${sortSelectValue}`);
  }, [sortSelectValue]);

  const onSearchValueHandler = (e) => {
    setSearchValue(e.target.value);
  };

  const onSortSelectValueHandler = (e) => {
    setSortSelectValue(e.target.value);
  };

  return (
    <>
      <div className={cls.controlsContainer}>
        <SearchInput onChange={onSearchValueHandler} value={searchValue} />

		<select value={sortSelectValue} onChange={onSortSelectValueHandler} className={cls.select}>
			<option value="all">Sort by</option>
			<option value="_sort=level">level ASC</option>
			<option value="_sort=-level">level DESC</option>
			<option value="_sort=completed">Completed ASC</option>
			<option value="_sort=-completed">Completed DESC</option>
		</select>
      </div>
	  
      {isLoading && <Loader />}
      {error && <p>Error: {error.message}</p>}
	  {cards.length === 0 && <p className={cls.noQuestionsFound}>No questions found</p>}
      <QuestionCardList cards={cards} />
    </>
  );
};


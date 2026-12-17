import cls from '@/Pages/HomePage/HomePage.module.css';
import { API_URL } from '@/constatns';
import { useState, useEffect, useRef } from 'react';
import { QuestionCardList } from '@/components/QuestionCardList';
import { Loader } from '@/components/Loader';
import { useFetch } from '@/hooks/useFetch';
import { SearchInput } from '@/components/SearchInput';
import { Button } from '@/components/Button';

const DEFAULT_PER_PAGE = 10;

export const HomePage = () => {
  const [searchParams, setSearchParams] = useState(`?_page=1&_per_page=${DEFAULT_PER_PAGE}`);
  const [questions, setQuestions] = useState([]);
  const [searchValue, setSearchValue] = useState('');
  const [sortSelectValue, setSortSelectValue] = useState('');
  const [countSelectValue, setCountSelectValue] = useState('');

  const controlsContainerRef = useRef();

  const getActivePageNumber = () => (questions.next === null ? questions.last : questions.next - 1);

  const [getQuestions, isLoading, error] = useFetch(async (url) => {
    const response = await fetch(`${API_URL}/${url}`);
    const questions = await response.json();

    setQuestions(questions);
    return questions;
  });

  const getCards = () => {
    if (questions?.data) {
      if (searchValue.trim()) {
        return questions.data.filter((questionTitle) =>
          questionTitle.question.toLowerCase().includes(searchValue.trim().toLowerCase()),
        );
      } else {
        return questions.data;
      }
    }
    return [];
  };

  const getPagination = () => {
    const totalPages = questions?.pages || 0;

    return Array(totalPages)
      .fill(0)
      .map((value, index) => index + 1);
  };

  const filteredQuestions = getCards();
  const paginationContainer = getPagination();

  useEffect(() => {
    getQuestions(`react${searchParams}`);
  }, [searchParams]);

  const onSearchValueHandler = (e) => {
    setSearchValue(e.target.value);
  };

  const onSortSelectValueHandler = (e) => {
    setSortSelectValue(e.target.value);

    setSearchParams(`?_page=1&_per_page=${countSelectValue}&${e.target.value}`);
  };

  const paginationHandler = (e) => {
    if (e.target.tagName === 'BUTTON') {
      setSearchParams(`?_page=${e.target.textContent}&_per_page=${countSelectValue}&${sortSelectValue}`);
      controlsContainerRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const onCountSelectValueHandler = (e) => {
    setCountSelectValue(e.target.value);

    setSearchParams(`?_page=1&_per_page=${e.target.value}&${sortSelectValue}`);
  };

  if (isLoading && !questions?.data) {
    return <Loader />;
  }

  return (
    <>
      <div className={cls.controlsContainer} ref={controlsContainerRef}>
        <SearchInput onChange={onSearchValueHandler} value={searchValue} />

        <select value={sortSelectValue} onChange={onSortSelectValueHandler} className={cls.select}>
          <option value="">All cards</option>
          <option value="_sort=level">level ASC</option>
          <option value="_sort=-level">level DESC</option>
          <option value="_sort=completed">Completed ASC</option>
          <option value="_sort=-completed">Completed DESC</option>
        </select>

        <select value={countSelectValue} onChange={onCountSelectValueHandler} className={cls.select}>
          <option value="6">6</option>
          <option value="10">10</option>
          <option value="20">20</option>
          <option value="20">20</option>
          <option value="100">100</option>
        </select>
      </div>

      {isLoading && <Loader />}

      {error && <p>Error: {error}</p>}

      <QuestionCardList cards={filteredQuestions} />

      {!isLoading && !error && filteredQuestions.length === 0 ? (
        <p className={cls.noQuestionsFound}>No questions found</p>
      ) : (
        paginationContainer.length > 1 && (
          <div className={cls.paginationContainer} onClick={paginationHandler}>
            {paginationContainer.map((value) => {
              return (
                <Button key={value} isActive={value === getActivePageNumber()}>
                  {value}
                </Button>
              );
            })}
          </div>
        )
      )}
    </>
  );
};

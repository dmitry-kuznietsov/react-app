import cls from '@/components/QuestionCardList/QuestionCardList.module.css';
import { QuestionCard } from '@/components/QuestionCard';

export const QuestionCardList = ({ cards }) => {
  return (
    <div className={cls.cardList}>
      {cards.map((card, index) => {
        return <QuestionCard card={card} key={index} />;
      })}
    </div>
  );
};

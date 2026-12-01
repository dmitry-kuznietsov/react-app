import cls from '@/components/QuestionCard/QuestionCard.module.css';
import { Button } from '@/components/Button';

export const QuestionCard = () => {
  return (
    <div className={cls.card}>
      <div className={cls.cardLabels}>
        <div>Level: 1</div>
        <div>Completed</div>
      </div>

      <h5 className={cls.cardTitle}>Sample Question</h5>

      <div className={cls.cardAnswers}>
        <label>Short answer:</label>
        <p className={cls.cardAnswer}>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sed, magni!</p>
      </div>

      <Button onClick={() => {}}>View</Button>
    </div>
  );
};

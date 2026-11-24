const items = [
  {
    task: 'Task 1',
    icon: '',
    isDone: true,
  },
  {
    task: 'Task 2',
    icon: 'icon2.png',
    isDone: false,
  },
  {
    task: 'Task 3',
    icon: 'icon1.png',
    isDone: true,
  },
];

export const List = () => {
  return (
    <div>
      {items.map((item, index) => (
        <div key={index} className={item.isDone ? 'done' : ''}>
          <img src={item.icon} alt="" />
          <p>{item.task}</p>
        </div>
      ))}
    </div>
  );
};

import cls from './SearchInput.module.css';

export const SearchInput = ({ value, onChange }) => {
  return (
    <div className={cls.inputContainer}>
      <label htmlFor="search">Search</label>
	  <input type="text" value={value} onChange={onChange} />
    </div>
  );
};
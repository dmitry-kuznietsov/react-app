import cls from './SearchInput.module.css';
import { SearchIcon } from '../icons';
import { useId } from 'react';

export const SearchInput = ({ value, onChange }) => {
	const inpuId = useId();
	
  return (
    <div className={cls.inputContainer}>
      <label className={cls.searchIcon} htmlFor={inpuId}><SearchIcon /></label>
	  <input className={cls.input} type="text" id={inpuId} value={value} onChange={onChange} placeholder="Search..."/>
    </div>
  );
};  
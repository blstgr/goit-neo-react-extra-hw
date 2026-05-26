import { useDispatch, useSelector } from 'react-redux';
import { changeFilter } from '../../redux/filters/slice.js';
import { selectNameFilter } from '../../redux/filters/selectors.js';
import css from './SearchBox.module.css';

export default function SearchBox() {
  const dispatch = useDispatch();
  const filter = useSelector(selectNameFilter);

  return (
    <label className={css.label}>
      Пошук за іменем або телефоном
      <input
        className={css.input}
        type="text"
        value={filter}
        onChange={(event) => dispatch(changeFilter(event.target.value))}
        placeholder="Введіть текст для пошуку"
      />
    </label>
  );
}

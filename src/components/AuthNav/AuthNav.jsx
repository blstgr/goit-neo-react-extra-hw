import { NavLink } from 'react-router-dom';
import css from './AuthNav.module.css';

const getLinkClass = ({ isActive }) =>
  isActive ? `${css.link} ${css.active}` : css.link;

export default function AuthNav() {
  return (
    <div className={css.wrapper}>
      <NavLink className={getLinkClass} to="/register">
        Реєстрація
      </NavLink>
      <NavLink className={getLinkClass} to="/login">
        Увійти
      </NavLink>
    </div>
  );
}

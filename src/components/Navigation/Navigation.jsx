import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectIsLoggedIn } from '../../redux/auth/selectors.js';
import css from './Navigation.module.css';

const getLinkClass = ({ isActive }) =>
  isActive ? `${css.link} ${css.active}` : css.link;

export default function Navigation() {
  const isLoggedIn = useSelector(selectIsLoggedIn);

  return (
    <nav className={css.nav}>
      <NavLink className={css.logo} to="/">
        Книга контактів
      </NavLink>
      {isLoggedIn && (
        <NavLink className={getLinkClass} to="/contacts">
          Контакти
        </NavLink>
      )}
    </nav>
  );
}

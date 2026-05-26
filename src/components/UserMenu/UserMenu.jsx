import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { logout } from '../../redux/auth/operations.js';
import { selectUser } from '../../redux/auth/selectors.js';
import css from './UserMenu.module.css';

export default function UserMenu() {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);

  const handleLogout = () => {
    dispatch(logout())
      .unwrap()
      .then(() => toast.success('Ви вийшли з акаунта'))
      .catch(() => toast.error('Не вдалося вийти. Спробуйте ще раз.'));
  };

  return (
    <div className={css.wrapper}>
      <p className={css.email}>{user.email}</p>
      <button className={css.button} type="button" onClick={handleLogout}>
        Вийти
      </button>
    </div>
  );
}

import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import DocumentTitle from '../../components/DocumentTitle/DocumentTitle.jsx';
import { selectIsLoggedIn } from '../../redux/auth/selectors.js';
import css from './HomePage.module.css';

export default function HomePage() {
  const isLoggedIn = useSelector(selectIsLoggedIn);

  return (
    <section className={css.hero}>
      <DocumentTitle>Книга контактів</DocumentTitle>
      <div className={css.content}>
        <p className={css.label}>Додаткова практика React</p>
        <h1 className={css.title}>Книга контактів</h1>
        <p className={css.text}>
          Зберігайте приватну колекцію контактів, швидко знаходьте потрібні
          номери, редагуйте записи та працюйте зі своїми даними після
          авторизації.
        </p>
        <Link className={css.link} to={isLoggedIn ? '/contacts' : '/register'}>
          {isLoggedIn ? 'Перейти до контактів' : 'Створити акаунт'}
        </Link>
      </div>
    </section>
  );
}

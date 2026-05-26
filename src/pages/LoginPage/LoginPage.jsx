import DocumentTitle from '../../components/DocumentTitle/DocumentTitle.jsx';
import LoginForm from '../../components/LoginForm/LoginForm.jsx';
import css from './LoginPage.module.css';

export default function LoginPage() {
  return (
    <section className={css.section}>
      <DocumentTitle>Вхід</DocumentTitle>
      <div className={css.card}>
        <h1 className={css.title}>Вхід до акаунта</h1>
        <p className={css.text}>
          Увійдіть, щоб продовжити роботу зі своїми контактами.
        </p>
        <LoginForm />
      </div>
    </section>
  );
}

import DocumentTitle from '../../components/DocumentTitle/DocumentTitle.jsx';
import RegistrationForm from '../../components/RegistrationForm/RegistrationForm.jsx';
import css from './RegistrationPage.module.css';

export default function RegistrationPage() {
  return (
    <section className={css.section}>
      <DocumentTitle>Реєстрація</DocumentTitle>
      <div className={css.card}>
        <h1 className={css.title}>Створення акаунта</h1>
        <p className={css.text}>
          Зареєструйтеся, щоб вести власну приватну книгу контактів.
        </p>
        <RegistrationForm />
      </div>
    </section>
  );
}

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ContactForm from '../../components/ContactForm/ContactForm.jsx';
import ContactList from '../../components/ContactList/ContactList.jsx';
import DocumentTitle from '../../components/DocumentTitle/DocumentTitle.jsx';
import SearchBox from '../../components/SearchBox/SearchBox.jsx';
import { fetchContacts } from '../../redux/contacts/operations.js';
import { selectError, selectLoading } from '../../redux/contacts/selectors.js';
import css from './ContactsPage.module.css';

export default function ContactsPage() {
  const dispatch = useDispatch();
  const loading = useSelector(selectLoading);
  const error = useSelector(selectError);

  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  return (
    <section>
      <DocumentTitle>Контакти</DocumentTitle>
      <div className={css.heading}>
        <div>
          <p className={css.label}>Приватна колекція</p>
          <h1 className={css.title}>Ваші контакти</h1>
        </div>
      </div>
      <div className={css.grid}>
        <ContactForm />
        <div className={css.contacts}>
          <SearchBox />
          {loading && <p className={css.status}>Завантаження...</p>}
          {error && <p className={css.error}>Помилка: {error}</p>}
          <ContactList />
        </div>
      </div>
    </section>
  );
}

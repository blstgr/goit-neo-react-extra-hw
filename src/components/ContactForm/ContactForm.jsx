import { Formik, Form, Field, ErrorMessage } from 'formik';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import * as Yup from 'yup';
import { addContact } from '../../redux/contacts/operations.js';
import { selectContacts } from '../../redux/contacts/selectors.js';
import css from './ContactForm.module.css';

const schema = Yup.object({
  name: Yup.string().min(2, 'Мінімум 2 символи').required("Ім'я обов'язкове"),
  number: Yup.string()
    .min(5, 'Мінімум 5 символів')
    .required("Номер обов'язковий"),
});

const initialValues = {
  name: '',
  number: '',
};

export default function ContactForm() {
  const dispatch = useDispatch();
  const contacts = useSelector(selectContacts);

  const handleSubmit = (values, actions) => {
    const isDuplicate = contacts.some(
      (contact) =>
        contact.name.toLowerCase() === values.name.trim().toLowerCase(),
    );

    if (isDuplicate) {
      toast.error(`${values.name} вже є у контактах`);
      actions.setSubmitting(false);
      return;
    }

    dispatch(
      addContact({ name: values.name.trim(), number: values.number.trim() }),
    )
      .unwrap()
      .then(() => {
        toast.success('Контакт додано');
        actions.resetForm();
      })
      .catch((error) => toast.error(error ?? 'Не вдалося додати контакт'))
      .finally(() => actions.setSubmitting(false));
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={schema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <Form className={css.form}>
          <label className={css.label}>
            Ім&apos;я
            <Field
              className={css.input}
              type="text"
              name="name"
              autoComplete="name"
            />
            <ErrorMessage className={css.error} name="name" component="span" />
          </label>
          <label className={css.label}>
            Телефон
            <Field
              className={css.input}
              type="tel"
              name="number"
              autoComplete="tel"
            />
            <ErrorMessage
              className={css.error}
              name="number"
              component="span"
            />
          </label>
          <button className={css.button} type="submit" disabled={isSubmitting}>
            Додати контакт
          </button>
        </Form>
      )}
    </Formik>
  );
}

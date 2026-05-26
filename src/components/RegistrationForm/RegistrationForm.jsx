import { Formik, Form, Field, ErrorMessage } from 'formik';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import * as Yup from 'yup';
import { register } from '../../redux/auth/operations.js';
import css from './RegistrationForm.module.css';

const schema = Yup.object({
  name: Yup.string().min(2, 'Мінімум 2 символи').required("Ім'я обов'язкове"),
  email: Yup.string()
    .email('Введіть коректний email')
    .required("Email обов'язковий"),
  password: Yup.string()
    .min(7, 'Пароль має містити щонайменше 7 символів')
    .required("Пароль обов'язковий"),
});

const initialValues = {
  name: '',
  email: '',
  password: '',
};

export default function RegistrationForm() {
  const dispatch = useDispatch();

  const handleSubmit = (values, actions) => {
    dispatch(register(values))
      .unwrap()
      .then(() => toast.success('Акаунт створено'))
      .catch((error) => toast.error(error ?? 'Не вдалося зареєструватися'))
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
            Email
            <Field
              className={css.input}
              type="email"
              name="email"
              autoComplete="email"
            />
            <ErrorMessage className={css.error} name="email" component="span" />
          </label>
          <label className={css.label}>
            Пароль
            <Field
              className={css.input}
              type="password"
              name="password"
              autoComplete="new-password"
            />
            <ErrorMessage
              className={css.error}
              name="password"
              component="span"
            />
          </label>
          <button className={css.button} type="submit" disabled={isSubmitting}>
            Зареєструватися
          </button>
        </Form>
      )}
    </Formik>
  );
}

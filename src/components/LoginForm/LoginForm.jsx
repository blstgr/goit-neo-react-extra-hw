import { Formik, Form, Field, ErrorMessage } from 'formik';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import * as Yup from 'yup';
import { login } from '../../redux/auth/operations.js';
import css from './LoginForm.module.css';

const schema = Yup.object({
  email: Yup.string()
    .email('Введіть коректний email')
    .required("Email обов'язковий"),
  password: Yup.string().required("Пароль обов'язковий"),
});

const initialValues = {
  email: '',
  password: '',
};

export default function LoginForm() {
  const dispatch = useDispatch();

  const handleSubmit = (values, actions) => {
    dispatch(login(values))
      .unwrap()
      .then(() => toast.success('Вітаємо у книзі контактів'))
      .catch((error) => toast.error(error ?? 'Невірний email або пароль'))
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
              autoComplete="current-password"
            />
            <ErrorMessage
              className={css.error}
              name="password"
              component="span"
            />
          </label>
          <button className={css.button} type="submit" disabled={isSubmitting}>
            Увійти
          </button>
        </Form>
      )}
    </Formik>
  );
}

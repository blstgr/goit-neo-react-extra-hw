import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Layout from '../Layout/Layout.jsx';
import PrivateRoute from '../PrivateRoute/PrivateRoute.jsx';
import RestrictedRoute from '../RestrictedRoute/RestrictedRoute.jsx';
import HomePage from '../../pages/HomePage/HomePage.jsx';
import ContactsPage from '../../pages/ContactsPage/ContactsPage.jsx';
import LoginPage from '../../pages/LoginPage/LoginPage.jsx';
import RegistrationPage from '../../pages/RegistrationPage/RegistrationPage.jsx';
import { refreshUser } from '../../redux/auth/operations.js';
import { selectIsRefreshing } from '../../redux/auth/selectors.js';
import css from './App.module.css';

export default function App() {
  const dispatch = useDispatch();
  const isRefreshing = useSelector(selectIsRefreshing);

  useEffect(() => {
    dispatch(refreshUser());
  }, [dispatch]);

  return isRefreshing ? (
    <div className={css.loader}>Оновлюємо сесію...</div>
  ) : (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route
            path="register"
            element={
              <RestrictedRoute
                component={<RegistrationPage />}
                redirectTo="/contacts"
              />
            }
          />
          <Route
            path="login"
            element={
              <RestrictedRoute
                component={<LoginPage />}
                redirectTo="/contacts"
              />
            }
          />
          <Route
            path="contacts"
            element={
              <PrivateRoute component={<ContactsPage />} redirectTo="/login" />
            }
          />
        </Route>
      </Routes>
      <Toaster position="top-right" toastOptions={{ duration: 2500 }} />
    </>
  );
}

import { useState } from 'react';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import ContactEditor from '../ContactEditor/ContactEditor.jsx';
import ConfirmModal from '../ConfirmModal/ConfirmModal.jsx';
import {
  deleteContact,
  updateContact,
} from '../../redux/contacts/operations.js';
import css from './Contact.module.css';

export default function Contact({ contact }) {
  const dispatch = useDispatch();
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const handleDelete = () => {
    dispatch(deleteContact(contact.id))
      .unwrap()
      .then(() => toast.success('Контакт видалено'))
      .catch((error) => toast.error(error ?? 'Не вдалося видалити контакт'))
      .finally(() => setIsConfirmOpen(false));
  };

  const handleUpdate = (values) => {
    dispatch(updateContact({ contactId: contact.id, contact: values }))
      .unwrap()
      .then(() => {
        toast.success('Контакт оновлено');
        setIsEditing(false);
      })
      .catch((error) => toast.error(error ?? 'Не вдалося оновити контакт'));
  };

  return (
    <li className={css.item}>
      {isEditing ? (
        <ContactEditor
          contact={contact}
          onSave={handleUpdate}
          onCancel={() => setIsEditing(false)}
        />
      ) : (
        <>
          <div className={css.info}>
            <p className={css.name}>{contact.name}</p>
            <a className={css.number} href={`tel:${contact.number}`}>
              {contact.number}
            </a>
          </div>
          <div className={css.actions}>
            <button
              className={css.edit}
              type="button"
              onClick={() => setIsEditing(true)}
            >
              Редагувати
            </button>
            <button
              className={css.delete}
              type="button"
              onClick={() => setIsConfirmOpen(true)}
            >
              Видалити
            </button>
          </div>
        </>
      )}
      {isConfirmOpen && (
        <ConfirmModal
          contactName={contact.name}
          onConfirm={handleDelete}
          onCancel={() => setIsConfirmOpen(false)}
        />
      )}
    </li>
  );
}

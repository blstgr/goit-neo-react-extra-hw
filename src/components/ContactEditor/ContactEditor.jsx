import { useState } from 'react';
import css from './ContactEditor.module.css';

export default function ContactEditor({ contact, onSave, onCancel }) {
  const [name, setName] = useState(contact.name);
  const [number, setNumber] = useState(contact.number);

  const handleSubmit = (event) => {
    event.preventDefault();
    onSave({ name: name.trim(), number: number.trim() });
  };

  return (
    <form className={css.form} onSubmit={handleSubmit}>
      <input
        className={css.input}
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        aria-label="Ім'я контакту"
        required
      />
      <input
        className={css.input}
        type="tel"
        value={number}
        onChange={(event) => setNumber(event.target.value)}
        aria-label="Номер контакту"
        required
      />
      <div className={css.actions}>
        <button className={css.save} type="submit">
          Зберегти
        </button>
        <button className={css.cancel} type="button" onClick={onCancel}>
          Скасувати
        </button>
      </div>
    </form>
  );
}

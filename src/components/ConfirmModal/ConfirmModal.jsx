import css from './ConfirmModal.module.css';

export default function ConfirmModal({ contactName, onConfirm, onCancel }) {
  return (
    <div className={css.backdrop}>
      <div className={css.modal} role="dialog" aria-modal="true">
        <h2 className={css.title}>Видалити контакт?</h2>
        <p className={css.text}>
          Контакт {contactName} буде видалено з вашої книги.
        </p>
        <div className={css.actions}>
          <button className={css.cancel} type="button" onClick={onCancel}>
            Скасувати
          </button>
          <button className={css.confirm} type="button" onClick={onConfirm}>
            Видалити
          </button>
        </div>
      </div>
    </div>
  );
}

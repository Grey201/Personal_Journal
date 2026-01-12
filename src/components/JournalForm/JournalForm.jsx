import styles from './JournalForm.module.css';
import cn from 'classnames';
import { useState } from 'react';

import Button from '../Button/Button';

export function JournalForm({ onSubmit }) {
  const [formValidState, setFormValidState] = useState({
    title: true,
    date: true,
    post: true,
  });

  const addJournalItem = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const formProps = Object.fromEntries(formData);
    let isFormValid = true;
    if (!formProps.title?.trim().length) {
      setFormValidState((state) => ({ ...state, title: false }));
      isFormValid = false;
    } else {
      setFormValidState((state) => ({ ...state, title: true }));
    }
    if (!formProps.post?.trim().length) {
      setFormValidState((state) => ({ ...state, post: false }));
      isFormValid = false;
    } else {
      setFormValidState((state) => ({ ...state, post: true }));
    }
    if (!formProps.date) {
      setFormValidState((state) => ({ ...state, date: false }));
      isFormValid = false;
    } else {
      setFormValidState((state) => ({ ...state, date: true }));
    }
    if (!isFormValid) return;
    onSubmit(formProps);
  };

  return (
    <form className={styles['journal-form']} onSubmit={addJournalItem}>
      <div>
        <input
          type='text'
          name='title'
          className={`${styles['input-title']} ${
            formValidState.date ? '' : styles['invalid']
          }`}
        />
      </div>
      <div>
        <label htmlFor='data'>
          <img src='/calendar.svg' alt='Иконка календарь' />
          <span>Дата</span>
        </label>
        <input
          type='date'
          name='date'
          id='data'
          className={`${styles['input']} ${
            formValidState.date ? '' : styles['invalid']
          }`}
        />
      </div>
      <input type='text' name='tag' cols='30' rows='10' />
      <textarea
        className={cn(styles['input'], {
          [styles['invalid']]: !formValidState.post,
        })}
        name='post'
      ></textarea>
      <Button text='Сохранить' />
    </form>
  );
}

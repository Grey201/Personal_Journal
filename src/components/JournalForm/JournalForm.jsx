import styles from './JournalForm.module.css';
import cn from 'classnames';
import { useEffect, useReducer, useRef, useContext } from 'react';
import Button from '../Button/Button';
import { INITIAL_STATE, formReducer } from './JournalForm.state';
import { Input } from '../Input/Input';
import { UserContext } from '../../context/user.context';

export function JournalForm({ onSubmit, data, onDelete }) {
  const [formState, dispatchForm] = useReducer(formReducer, INITIAL_STATE);
  const { isValid, isFormReadyToSubmit, values } = formState;
  const titleRef = useRef();
  const dateRef = useRef();
  const postRef = useRef();
  const { userId } = useContext(UserContext);

  const focusError = (isValid) => {
    switch (true) {
      case !isValid.title:
        titleRef.current.focus();
        break;
      case !isValid.date:
        dateRef.current.focus();
        break;
      case !isValid.post:
        postRef.current.focus();
        break;
    }
  };

  useEffect(() => {
    if (!data) {
      dispatchForm({ type: 'CLEAR' });
      dispatchForm({ type: 'SET_VALUE', payload: { userId } });
    }
    dispatchForm({ type: 'SET_VALUE', payload: { ...data } });
  }, [data]);

  useEffect(() => {
    let timerId;
    if (!isValid.date || !isValid.title || !isValid.post) {
      focusError(isValid);
      timerId = setTimeout(() => {
        dispatchForm({ type: 'RESET_VALIDITY' });
      }, 2000);
    }
    return () => clearTimeout(timerId);
  }, [isValid]);

  useEffect(() => {
    if (isFormReadyToSubmit) {
      onSubmit(values);
      dispatchForm({ type: 'CLEAR' });
      dispatchForm({ type: 'SET_VALUE', payload: { userId } });
    }
  }, [isFormReadyToSubmit, onSubmit, values, userId]);

  useEffect(() => {
    dispatchForm({ type: 'SET_VALUE', payload: { userId } });
  }, [userId]);

  const addJournalItem = (e) => {
    e.preventDefault();
    dispatchForm({ type: 'SUBMIT' });
  };

  const onChange = (e) => {
    dispatchForm({
      type: 'SET_VALUE',
      payload: { [e.target.name]: e.target.value },
    });
  };

  const deleteJournalItem = () => {
    onDelete(data.id);
    dispatchForm({ type: 'CLEAR' });
    dispatchForm({ type: 'SET_VALUE', payload: { userId } });
  };

  return (
    <form className={styles['journal-form']} onSubmit={addJournalItem}>
      <div className={styles['wrapper']}>
        <Input
          type='text'
          name='title'
          ref={titleRef}
          value={values.title}
          onChange={onChange}
          appearance='title'
          isValid={isValid.title}
        />
        {data?.id && (
          <button
            className={styles['delete']}
            type='button'
            onClick={deleteJournalItem}
          >
            <img src='/archive.svg' alt='Кнопка удалить' />
          </button>
        )}
      </div>

      <div className={styles['wrapper']}>
        <label htmlFor='date'>
          <img src='/calendar.svg' alt='Иконка календарь' />
          <span>Дата</span>
        </label>
        <Input
          appearance='text'
          type='date'
          name='date'
          id='date'
          value={
            values.date ? new Date(values.date).toISOString().slice(0, 10) : ''
          }
          onChange={onChange}
          ref={dateRef}
          isValid={isValid.date}
        />
      </div>
      <div className={styles['wrapper']}>
        <label htmlFor='tag'>
          <img src='/folder.svg' alt='Иконка тег' />
          <span>Метки</span>
        </label>
        <Input
          appearance='text'
          type='text'
          name='tag'
          id='tag'
          onChange={onChange}
          value={values.tag}
          cols='30'
          rows='10'
        />
      </div>
      <textarea
        className={cn(styles['input'], {
          [styles['invalid']]: !isValid.post,
        })}
        name='post'
        value={values.post}
        onChange={onChange}
        ref={postRef}
        rows='8'
      ></textarea>
      <Button>Сохранить</Button>
    </form>
  );
}

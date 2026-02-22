import styles from './JournalForm.module.css';
import cn from 'classnames';
import { useEffect, useReducer, useRef, useContext } from 'react';
import Button from '../Button/Button';
import { INITIAL_STATE, formReducer } from './JournalForm.sate';
import { Input } from '../Input/input';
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
      <div>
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
      <div>
        <label htmlFor='data'>
          <img src='/calendar.svg' alt='Иконка календарь' />
          <span>Дата</span>
        </label>
        <Input
          type='date'
          name='date'
          id='data'
          value={
            values.date ? new Date(values.date).toISOString().slice(0, 10) : ''
          }
          onChange={onChange}
          ref={dateRef}
          isValid={isValid.date}
        />
      </div>
      <Input
        type='text'
        name='tag'
        onChange={onChange}
        value={values.tag}
        cols='30'
        rows='10'
      />
      <textarea
        className={cn(styles['input'], {
          [styles['invalid']]: !isValid.post,
        })}
        name='post'
        value={values.post}
        onChange={onChange}
        ref={postRef}
      ></textarea>
      <Button>Сохранить</Button>
    </form>
  );
}

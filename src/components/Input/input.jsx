import styles from './Input.module.css';
import cn from 'classnames';
import { forwardRef } from 'react';

export const Input = forwardRef(function Input(
  { className, isValid = true, appearance, ...props },
  ref,
) {
  return (
    <input
      {...props}
      ref={ref}
      className={cn(className, {
        [styles['invalid']]: !isValid,
        [styles['input-title']]: appearance === 'title',
        [styles['input']]: appearance === 'text',
      })}
    />
  );
});

import { useContext, useMemo } from 'react';
import CardButton from '../CardButton/CardButton';
import JournalItem from '../JournalItem/JournalItem';
import './JournalList.css';
import { UserContext } from '../../context/user.context';

export function JournalList({ items, setItem }) {
  const { userId } = useContext(UserContext);

  const sortItems = (a, b) => (a.date < b.date ? 1 : -1);

  const filterItems = useMemo(
    () => items.filter((el) => el.userId === userId).sort(sortItems),
    [items, userId],
  );

  if (items.length === 0) {
    return <p>Записей пока нет, добавьте первую </p>;
  }

  return (
    <>
      {filterItems.map((el) => (
        <CardButton key={el.id} onClick={() => setItem(el)}>
          <JournalItem title={el.title} date={el.date} post={el.post} />
        </CardButton>
      ))}
    </>
  );
}

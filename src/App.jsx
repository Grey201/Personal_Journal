import './App.css';
import JournalAddButton from './components/JournalAddButton/JournalAddButton';
import CardButton from './components/CardButton/CardButton';
import JournalItem from './components/JournalItem/JournalItem';
import { LeftPanel } from './layouts/LeftPanel/LeftPanel';
import { Body } from './layouts/Body/Body';
import { Header } from './components/Header/Header';
import { JournalList } from './components/JournalList/JournalList';
import { useEffect, useState } from 'react';
import { JournalForm } from './components/JournalForm/JournalForm';

export default function App() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('data'));
    if (data) {
      setItems(
        data.map((item) => ({
          ...item,
          date: new Date(item.date),
        }))
      );
    }
  }, []);

  useEffect(() => {
    console.log('Запись');
    if (items.length) localStorage.setItem('data', JSON.stringify(items));
  }, [items]);

  const addItem = (item) =>
    setItems((oldItem) => [
      ...oldItem,
      {
        id: oldItem.length > 0 ? Math.max(...oldItem.map((i) => i.id)) + 1 : 1,
        title: item.title,
        post: item.post,
        date: new Date(item.date),
      },
    ]);

  const sortItems = (a, b) => (a.date < b.date ? 1 : -1);

  return (
    <div className='app'>
      <LeftPanel>
        <Header />
        <JournalAddButton />
        <JournalList>
          {items.length === 0 ? (
            <p>Записей нет. добавьте первую </p>
          ) : (
            items.sort(sortItems).map((el) => (
              <CardButton key={el.id}>
                <JournalItem title={el.title} date={el.date} text={el.text} />
              </CardButton>
            ))
          )}
        </JournalList>
      </LeftPanel>
      <Body>
        <JournalForm onSubmit={addItem} />
      </Body>
    </div>
  );
}

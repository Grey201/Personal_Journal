import './JournalItem.css';

export default function JournalItem({ title, date, text }) {
  const formateDate = new Intl.DateTimeFormat('ru-RU').format(date);

  return (
    <>
      <h2 className='journal-item__header'>{title}</h2>
      <div className='journal-item__body'>
        <div className='journal-item__date'>{formateDate}</div>
        <div className='journal-item__text'>{text}</div>
      </div>
    </>
  );
}

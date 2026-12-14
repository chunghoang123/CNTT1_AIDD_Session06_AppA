import {useState} from 'react';
import {createRoot} from 'react-dom/client';
import Rooms from './Rooms.jsx';
import MyBookings from './MyBookings.jsx';
import './styles.css';

function App() {
  const [tab, setTab] = useState('rooms');
  return (
    <main>
      <h1>Đặt phòng họp</h1>
      <nav>
        <button type="button" onClick={() => setTab('rooms')} disabled={tab === 'rooms'}>Phòng họp</button>{' '}
        <button type="button" onClick={() => setTab('mine')} disabled={tab === 'mine'}>Lịch của tôi</button>
      </nav>
      {tab === 'rooms' ? <Rooms /> : <MyBookings />}
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);

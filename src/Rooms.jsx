import {useEffect, useState} from 'react';
import BookingForm from './BookingForm.jsx';

export default function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetch('/api/rooms').then((response) => response.json()).then(setRooms);
  }, []);

  return (
    <section>
      <h2>Phòng họp</h2>
      <ul>
        {rooms.map((room) => (
          <li key={room.id}>
            {room.name} — {room.capacity} chỗ{' '}
            <button type="button" onClick={() => setSelected(String(room.id))}>Chọn đặt phòng</button>
          </li>
        ))}
      </ul>
      {selected && <BookingForm key={selected} initialRoomId={selected} />}
    </section>
  );
}

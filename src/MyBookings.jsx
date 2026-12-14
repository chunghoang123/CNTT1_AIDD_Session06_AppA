import {useEffect, useState} from 'react';

const OWNER = 'Nam';

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState('');

  const load = () =>
    fetch(`/api/bookings?owner=${encodeURIComponent(OWNER)}`).then((response) => response.json()).then(setBookings);

  useEffect(() => {
    load();
  }, []);

  const cancel = async (booking) => {
    if (!window.confirm(`Hủy lịch "${booking.title}"?`)) return;
    const response = await fetch(`/api/bookings/${booking.id}?owner=${encodeURIComponent(OWNER)}`, {method: 'DELETE'});
    setMessage(response.ok ? 'Đã hủy lịch' : (await response.json()).error);
    load();
  };

  return (
    <section>
      <h2>Lịch của tôi</h2>
      {bookings.length === 0 && <p>Chưa có lịch đặt nào.</p>}
      <ul>
        {bookings.map((booking) => (
          <li key={booking.id}>
            {booking.date} {booking.startTime}–{booking.endTime} · {booking.roomName} · {booking.title}{' '}
            <button type="button" onClick={() => cancel(booking)}>Hủy</button>
          </li>
        ))}
      </ul>
      <p>{message}</p>
    </section>
  );
}

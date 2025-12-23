import axios from "axios";
import { useEffect, useState } from "react";

export default function SearchFlights() {
  const [flights, setFlights] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/flights")
      .then(res => setFlights(res.data));
  }, []);

  return (
    <div>
      {flights.map(f => (
        <div key={f.id}>
          {f.airline} - ₹{f.current_price}
        </div>
      ))}
    </div>
  );
}

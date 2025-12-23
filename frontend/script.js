const API = "http://localhost:5000";

// Load flights
fetch(`${API}/api/flights`)
  .then(res => res.json())
  .then(data => {
    const div = document.getElementById("flights");
    data.forEach(f => {
      div.innerHTML += `
        <div class="flight">
          <strong>${f.flight_id}</strong> |
          ${f.airline} |
          ${f.departure_city} → ${f.arrival_city} |
          ₹${f.current_price}
        </div>
      `;
    });
  });

// Book flight
function bookFlight() {
  const passengerName = document.getElementById("passengerName").value;
  const flightId = document.getElementById("flightId").value;

  fetch(`${API}/api/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      passenger_name: passengerName,
      flight_id: flightId
    })
  })
    .then(res => res.json())
    .then(data => {
      document.getElementById("result").innerText =
        `Booked! PNR: ${data.pnr}, Price: ₹${data.final_price}`;
      loadBookings();
    })
    .catch(() => {
      document.getElementById("result").innerText = "Booking failed";
    });
}

// Load booking history
function loadBookings() {
  fetch(`${API}/api/bookings`)
    .then(res => res.json())
    .then(data => {
      const div = document.getElementById("bookings");
      div.innerHTML = "";
      data.forEach(b => {
        div.innerHTML += `
          <div class="booking">
            ${b.passenger_name} |
            ${b.flight_id} |
            ₹${b.price_paid} |
            PNR: ${b.pnr}
          </div>
        `;
      });
    });
}

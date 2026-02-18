import { useDispatch, useSelector } from "react-redux";
import { saveBooking } from "../features/flights/flightSlice";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function FlightBooking() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const search = useSelector((state) => state.flights.search);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");

  const handleSubmit = () => {
    if (!firstName || !lastName || !email || !mobile) {
      alert("Please fill all fields");
      return;
    }

    dispatch(
      saveBooking({
        firstName,
        lastName,
        email,
        mobile,
        search,
      })
    );

    navigate("/confirmation");
  };

  return (
    <div>
      <h2>Flight Booking</h2>

      <p>From: {search.from}</p>
      <p>To: {search.to}</p>
      <p>Date: {search.date}</p>

      <input
        type="text"
        placeholder="First Name"
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Last Name"
        value={lastName}
        onChange={(e) => setLastName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Email Id"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="text"
        placeholder="Mobile Number"
        value={mobile}
        onChange={(e) => setMobile(e.target.value)}
      />

      <button onClick={handleSubmit}>
        CONFIRM BOOKING
      </button>
    </div>
  );
}

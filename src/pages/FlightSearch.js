import { useDispatch } from "react-redux";
import { saveSearch } from "../features/flights/flightSlice";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function FlightSearch() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [tripType, setTripType] = useState("oneway");
  const [returnDate, setReturnDate] = useState("");

  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");

  const handleSearch = () => {
    if (!from || !to || !date) {
      alert("Please fill all required fields");
      return;
    }

    if (tripType === "roundtrip" && !returnDate) {
      alert("Please select return date");
      return;
    }

    dispatch(
      saveSearch({
        tripType,
        from,
        to,
        date,
        returnDate: tripType === "roundtrip" ? returnDate : null,
      })
    );

    navigate("/flight-booking");
  };

  // ✅ RETURN MUST BE INSIDE THE FUNCTION
  return (
  <div className="container">

    <div className="trip-type">
      <label>
        <input
          type="radio"
          name="tripType"
          value="oneway"
          checked={tripType === "oneway"}
          onChange={() => setTripType("oneway")}
        />
        One Way
      </label>

      <label>
        <input
          type="radio"
          name="tripType"
          value="roundtrip"
          checked={tripType === "roundtrip"}
          onChange={() => setTripType("roundtrip")}
        />
        Round Trip
      </label>
    </div>

    <select value={from} onChange={(e) => setFrom(e.target.value)}>
      <option value="">Source City</option>
      <option value="MUMBAI">MUMBAI</option>
      <option value="DELHI">DELHI</option>
    </select>

    <select value={to} onChange={(e) => setTo(e.target.value)}>
      <option value="">Destination City</option>
      <option value="BHUBANESWAR">BHUBANESWAR</option>
      <option value="DELHI">DELHI</option>
    </select>

    <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />

    {tripType === "roundtrip" && (
      <input
        type="date"
        value={returnDate}
        onChange={(e) => setReturnDate(e.target.value)}
      />
    )}

    {/* 🔴 REQUIRED SELECTOR */}
    <button className="book-flight" onClick={handleSearch}>
      SEARCH FLIGHT
    </button>

  </div>
);
}
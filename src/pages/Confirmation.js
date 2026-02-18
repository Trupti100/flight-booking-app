import { useNavigate } from "react-router-dom";

export default function Confirmation() {
  const navigate = useNavigate();

  return (
    <div>
      <h2>Thank you for the Booking</h2>
      <button onClick={() => navigate("/")}>
        BACK TO HOME
      </button>
    </div>
  );
}

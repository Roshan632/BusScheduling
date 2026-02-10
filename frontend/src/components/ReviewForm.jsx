import { useState } from "react";
import api from "../api/api.jsx";

const ReviewForm = ({ busId }) => {
  const [form, setForm] = useState({ comment: "", rating: "" });
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post(`/bus/${busId}/review`, form);
      setMessage("Review added successfully!");
      setForm({ comment: "", rating: "" });
    } catch (err) {
      setMessage(err.response?.data?.message || "Failed to add review");
    }
  };

  return (
    <form className="mt-2 flex flex-col space-y-2" onSubmit={handleSubmit}>
      {message && <p className="text-green-600">{message}</p>}
      <textarea
        placeholder="Comment"
        value={form.comment}
        onChange={(e) => setForm({ ...form, comment: e.target.value })}
        className="border p-2 rounded"
        required
      />
      <input
        type="number"
        placeholder="Rating (1-5)"
        value={form.rating}
        onChange={(e) => setForm({ ...form, rating: e.target.value })}
        className="border p-2 rounded"
        min={1}
        max={5}
        required
      />
      <button className="bg-green-600 text-white py-1 px-2 rounded w-max">
        Submit Review
      </button>
    </form>
  );
};

export default ReviewForm;

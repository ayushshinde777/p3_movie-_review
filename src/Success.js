import { useState, useRef } from "react";
import db from "./Firebase";
import { ref, set } from "firebase/database";

function MovieReview() {
  const rName = useRef();

  const [name, setName] = useState("");
  const [movie, setMovie] = useState("");
  const [rating, setRating] = useState(0);
  const [msg, setMsg] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!name.trim()) {
      alert("Please enter your name.");
      setMsg("");
      rName.current.focus();
      return;
    }

    if (!movie.trim()) {
      alert("Please enter the movie name.");
      setMsg("");
      return;
    }

    if (rating === 0) {
      alert("Please select a rating.");
      setMsg("");
      return;
    }

    const data = { name, movie, rating };
    const node = `${name}_${new Date().getTime()}`;
    const dbRef = ref(db, "movieReviews/" + node);
    set(dbRef, data);

    setName("");
    setMovie("");
    setRating(0);
    setMsg("Thanks for your review!");
    rName.current.focus();
  };

  const renderStars = () => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span
          key={i}
          style={{
            fontSize: "2rem",
            color: i <= rating ? "gold" : "lightgray",
            cursor: "pointer",
            margin: "0 5px",
          }}
          onClick={() => setRating(i)}
        >
          ★
        </span>
      );
    }
    return stars;
  };

  return (
    <div
      style={{
        backgroundImage: "url('./film.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        paddingTop: "50px",
        color: "white",
        textShadow: "1px 1px 2px black",
      }}
    >
      <center>
        <h1>Submit Your Movie Review:</h1>

        <form
          onSubmit={handleSubmit}
          style={{
            backgroundColor: "rgba(0,0,0,0.6)",
            padding: "20px",
            borderRadius: "10px",
            display: "inline-block",
          }}
        >
          <input
            type="text"
            placeholder="Enter your name"
            ref={rName}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <br />
          <br />
          <input
            type="text"
            placeholder="Enter movie name"
            value={movie}
            onChange={(e) => setMovie(e.target.value)}
          />
          <br />
          <br />
          <label>Rate the movie:</label>
          <br />
          {renderStars()}
          <br />
          <br />
          <input
            type="submit"
            disabled={!name || !movie || rating === 0}
            style={{ cursor: "pointer" }}
          />
        </form>

        {msg && <h2>{msg}</h2>}
        {rating > 0 && (
          <p>
            <strong>Current Rating:</strong> {rating} / 5
          </p>
        )}
      </center>
    </div>
  );
}

export default MovieReview;

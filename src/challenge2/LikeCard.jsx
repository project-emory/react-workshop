import { LikeButton } from "./LikeButton.jsx";

export function LikeCard({ title, description }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <p>{description}</p>
      {/* render LikeButton here */}
    </div>
  );
}

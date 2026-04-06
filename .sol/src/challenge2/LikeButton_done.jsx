import { useState } from "react";

export function LikeButton() {
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);

  function handleClick() {
    if (liked) {
      setLikes(likes - 1);
      setLiked(false);
    } else {
      setLikes(likes + 1);
      setLiked(true);
    }
  }

  return (
    <div>
      <button onClick={handleClick}>{liked ? "Unlike" : "Like"}</button>
      <p>{likes} likes</p>
    </div>
  );
}

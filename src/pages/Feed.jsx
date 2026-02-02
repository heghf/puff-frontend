import { useEffect, useState } from "react";
import { getPosts, createPost } from "../api/api";

export default function Feed({ token, logout }) {
  const [posts, setPosts] = useState([]);
  const [caption, setCaption] = useState("");

  useEffect(() => {
    loadPosts();
  }, []);

  async function loadPosts() {
    const data = await getPosts(token);
    setPosts(data);
  }

  async function handlePost() {
    await createPost(token, caption);
    setCaption("");
    loadPosts();
  }

  return (
    <div>
      <h2>PUFF Feed</h2>
      <button onClick={logout}>Logout</button>
      <input value={caption} onChange={e => setCaption(e.target.value)} placeholder="Write post" />
      <button onClick={handlePost}>Post</button>

      {posts.map(p => (
        <div key={p.id}>{p.caption}</div>
      ))}
    </div>
  );
}

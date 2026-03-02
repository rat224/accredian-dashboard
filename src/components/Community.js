import React, { useState } from "react";

function Community({ user }) {

  const [posts, setPosts] = useState([]);
  const [post, setPost] = useState("");

  const addPost = () => {

    if (post === "") return;

    setPosts([
      ...posts,
      {
        user,
        post
      }
    ]);

    setPost("");

  };

  return (

    <div>

      <h2>Course Community</h2>

      <input
        value={post}
        onChange={(e) => setPost(e.target.value)}
        placeholder="Ask doubt or share info"
      />

      <button onClick={addPost}>
        Post
      </button>

      <div>

        {posts.map((p, index) => (

          <div key={index} className="post">

            <b>{p.user}</b>
            <p>{p.post}</p>

          </div>

        ))}

      </div>

    </div>

  );

}

export default Community;
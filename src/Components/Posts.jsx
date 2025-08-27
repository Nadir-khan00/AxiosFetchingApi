import { useEffect, useState } from "react";
import { deletePost, postData } from "../Api/PostApi";
import "./Post.css";
import { Form } from "./Form";
const Post = () => {
  const [posts, setPosts] = useState([]);
  const [updateDataApi, setUpdateDataApi] = useState({});

  const fetchPosts = async () => {
    try {
      const response = await postData();
      //   console.log(response.data);
      setPosts(response.data);
    } catch (error) {
      console.error("Error fetching posts:", error);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleDeletePost = async (id) => {
    try {
      const res = await deletePost(id);
      if (res.status === 200) {
        const updatedPosts = posts.filter((curElem) => {
          return curElem.id !== id;
        });
        setPosts(updatedPosts);
        console.log("Post deleted successfully", id);
      } else {
        console.log("Failed to delete post", res.status);
      }
    } catch (error) {
      console.log("Error deleting post:", error);
    }
  };

  const handleEditPost = (curElem) => setUpdateDataApi(curElem);

  return (
    <>
      <section>
        <Form
          posts={posts}
          setPosts={setPosts}
          updateDataApi={updateDataApi}
          setUpdateDataApi={setUpdateDataApi}
        />
      </section>
      <section>
        <ol className="posts-list">
          {posts.map((curElem, index) => {
            const { id, title, body } = curElem;
            return (
              <li key={id} className="post-card">
                <div className="post-card-number">{index + 1}</div>
                <h3 className="post-card-title">Title: {title}</h3>
                <p className="post-card-body">News: {body}</p>

                <div className="post-card-actions">
                  <button
                    className="btn-edit"
                    onClick={() => handleEditPost(curElem)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn-dlt"
                    onClick={() => handleDeletePost(id)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </>
  );
};
export default Post;

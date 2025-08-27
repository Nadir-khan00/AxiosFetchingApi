import { useState } from "react";
import { addPost, updatePost } from "../Api/PostApi";
import { useEffect } from "react";

export const Form = ({ posts, setPosts, updateDataApi, setUpdateDataApi }) => {
  const [data, setData] = useState({
    title: "",
    body: "",
  });

  let isEmpty = Object.keys(updateDataApi).length === 0;

  useEffect(() => {
    updateDataApi &&
      setData({
        title: updateDataApi.title || "",
        body: updateDataApi.body || "",
      });
  }, [updateDataApi]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const action = e.nativeEvent.submitter.value;
    if (action === "ADD") {
      addPostData();
    } else if (action === "Edit") {
      updatePostData();
    }
  };

  const updatePostData = async () => {
    try {
      const res = await updatePost(updateDataApi.id, data);
      if (res.status === 200) {
        setPosts((prev) => {
          return prev.map((curElem) => {
            return curElem.id === updateDataApi.id ? res.data : curElem;
          });
        });
        setData({ title: "", body: "" });
        setUpdateDataApi({});
      }
    } catch (error) {
      console.log("Error updating post:", error);
    }
  };

  const addPostData = async () => {
    const res = await addPost(data);
    // console.log(res);

    if (res.status === 201) {
      setPosts([...posts, res.data]);
      setData({ title: "", body: "" });
    } else {
      console.error("Failed to add post", res.status);
    }
  };

  return (
    <form onSubmit={handleFormSubmit}>
      <div className="search-container">
        <input
          type="text"
          name="title"
          placeholder="Search by title"
          className="search-input"
          value={data.title}
          onChange={handleInputChange}
        />
        <input
          type="text"
          name="body"
          placeholder="Search by author"
          className="search-input"
          value={data.body}
          onChange={handleInputChange}
        />
        <button className="search-button" value={isEmpty ? "ADD" : "Edit"}>
          {isEmpty ? "ADD" : "Edit"}
        </button>
      </div>
    </form>
  );
};

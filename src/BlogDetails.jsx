import { useNavigate, useParams } from "react-router-dom";
import useFetch from "./hooks/useFetch";

const BlogDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    data: blog,
    error,
    isPending,
  } = useFetch("http://localhost:8000/blogs/" + id);

  const handleDelete = ()=>{
    fetch('http://localhost:8000/blogs/' + blog.id,{
      method: 'DELETE'
    })
    .then(()=>{
      navigate('/');
    })
  }
  return (
    <div className="blog-details">
      {isPending && <h2>Loading...</h2>}
      {error && <div>{error}</div>}
      {blog && (
        <div>
          <h1>{blog.title}</h1>
          <h3>Written by {blog.author}</h3>
          <div>{blog.body}</div>
          <button onClick={handleDelete}>delete</button>
        </div>
      )}
    </div>
  );
};

export default BlogDetails;

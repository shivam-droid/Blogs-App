import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Create = () => {
  const [title,setTitle] = useState('');
  const [body,setBody] = useState('');
  const [author,setAuthor] = useState('');
  const navigate = useNavigate();
  const [isPending,setIsPending] = useState(false);

  const handleSubmit = (e)=>{
    e.preventDefault();
    setIsPending(true);
    const blog = {title,body,author};
    fetch('http://localhost:8000/blogs',{
      method: 'POST',
      headers: {'ContentType':'Application/json'},
      body: JSON.stringify(blog)
    })
    .then(()=>{
      navigate('/');
      setIsPending(false);
    })
  }

    return (
      <div className="create">
        <form onSubmit={handleSubmit}>
          <label>Blog Title:</label>
          <input
            type="text"
            required
            value={title}
            onChange={(e)=>setTitle(e.target.value)}
          ></input>
          <label>Blog Body:</label>
          <textarea
            required
            value={body}
            onChange={(e)=>setBody(e.target.value)}
          ></textarea>
          <label>Written by:</label>
          <select
            onChange={(e)=>setAuthor(e.target.value)}
            value={author}
          >
            <option value='Mario'>Mario</option>
            <option value='John'>John</option>
          </select>
          {!isPending && <button>Submit</button>}
          {isPending && <button disabled>Adding Blog...</button>}
        </form>
      </div>
    );
}
 
export default Create;
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true // ⚠️ Only for development! Not safe for production
});

const CreateBlog = () => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [author, setAuthor] = useState('mario');
  const history = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const blog = { title, body, author };

    fetch('http://localhost:3001/blogs/', {
      method: 'POST',
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(blog)
    }).then(() => {

      history('/');
    })
  }
  const generateBlog = async () => {
    setBody("Please wait while I generate the blog body using AI...");
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: "Write a blog about the topic: " + title }],
    });
    setBody(response.choices[0].message.content);
  }

  return (
    <div className="container">
        <div className="row">
            <div className="col-md-8 offset-md-3">
      <h2>Add a New Blog</h2>
      <form className="form-group">
        <div className="form-group mb-3">
            <label className="form-label" htmlFor="title">Blog title:</label>
            <input className="form-control" id="title"
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            />
        </div>
        <div className="form-group mb-3">
        <label className="form-label mb-2 pb-2" htmlFor="body">Blog body:</label>
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-stars" viewBox="0 0 16 16">
        <path d="M7.657 6.247c.11-.33.576-.33.686 0l.645 1.937a2.89 2.89 0 0 0 1.829 1.828l1.936.645c.33.11.33.576 0 .686l-1.937.645a2.89 2.89 0 0 0-1.828 1.829l-.645 1.936a.361.361 0 0 1-.686 0l-.645-1.937a2.89 2.89 0 0 0-1.828-1.828l-1.937-.645a.361.361 0 0 1 0-.686l1.937-.645a2.89 2.89 0 0 0 1.828-1.828zM3.794 1.148a.217.217 0 0 1 .412 0l.387 1.162c.173.518.579.924 1.097 1.097l1.162.387a.217.217 0 0 1 0 .412l-1.162.387A1.73 1.73 0 0 0 4.593 5.69l-.387 1.162a.217.217 0 0 1-.412 0L3.407 5.69A1.73 1.73 0 0 0 2.31 4.593l-1.162-.387a.217.217 0 0 1 0-.412l1.162-.387A1.73 1.73 0 0 0 3.407 2.31zM10.863.099a.145.145 0 0 1 .274 0l.258.774c.115.346.386.617.732.732l.774.258a.145.145 0 0 1 0 .274l-.774.258a1.16 1.16 0 0 0-.732.732l-.258.774a.145.145 0 0 1-.274 0l-.258-.774a1.16 1.16 0 0 0-.732-.732L9.1 2.137a.145.145 0 0 1 0-.274l.774-.258c.346-.115.617-.386.732-.732z"/>
        </svg>&nbsp;&nbsp;
        <button className="btn btn-primary" onClick={generateBlog} type="button">Generate Blog Body using AI</button>
        <textarea className="form-control" id="body"
          required
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows="15"
          placeholder="Please click the button to generate the blog body using AI"
          disabled={body === "Please click the button to generate the blog body using AI" || body === ""}
        ></textarea>
        </div>
        <div className="form-group mb-5">
        <label className="form-label" htmlFor="author">Blog author:</label>
        <select className="form-control"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        >
          <option value="admin">Admin</option>
          <option value="shekhar">Shekhar</option>
        </select>
        </div>
        <div className="form-group mb-5">
        <button className="btn btn-primary" onClick={handleSubmit} type="button">Add Blog</button>
        </div>
      </form>
      </div>
      </div>
    </div>
  );
}

export default CreateBlog;
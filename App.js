import React, {useEffect, useState} from 'react';
import axios from 'axios';

function App(){
  const [posts, setPosts] = useState([]);
  const [text, setText] = useState('');
  useEffect(()=> {
    axios.get('http://localhost:5000/api/posts').then(res => setPosts(res.data));
  }, []);
  const create = async () => {
    await axios.post('http://localhost:5000/api/posts', { user: 'You', text });
    const res = await axios.get('http://localhost:5000/api/posts');
    setPosts(res.data);
    setText('');
  }
  const like = async (id) => {
    await axios.post(`/api/like/${id}`);
    const res = await axios.get('http://localhost:5000/api/posts');
    setPosts(res.data);
  }
  return (
    <div style={{padding:20}}>
      <h2>Social Media App (Starter)</h2>
      <div>
        <input value={text} onChange={e=>setText(e.target.value)} placeholder="Write post" />
        <button onClick={create}>Post</button>
      </div>
      <ul>
        {posts.map(p => <li key={p.id}>{p.user}: {p.text} <button onClick={()=>like(p.id)}>Like ({p.likes})</button></li>)}
      </ul>
    </div>
  );
}

export default App;

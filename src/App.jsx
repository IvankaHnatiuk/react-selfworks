import { useState } from "react";
import useFetch from "./hooks/useFetch"
import Navbar from "./components/Navbar";

function App() {
  const [url, setUrl] = useState();
  const data = useFetch(url, url);

  

  return (
    <>
    <Navbar />
    <h1>Titles</h1>
    <button onClick={()=>setUrl('https://jsonplaceholder.typicode.com/posts')}>Posts</button>
    <button onClick={()=>setUrl('https://jsonplaceholder.typicode.com/users')}>Users</button>
    <ul>
      {data && data.map((post)=> <li key={post.id}>{post.title || post.name}</li> )}
    </ul>
    </>
  )
}

export default App

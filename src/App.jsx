
import { useRef } from "react";
function App() {

  const usernameRef=useRef();
  const passwordRef=useRef();

  const handleForm = (e) => {
    e.preventDefault();
    const username = document.querySelector('#username').value;
    const password = document.querySelector('#password').value;
    console.log(username, password);
  }

  const handleFormRef = (e) => {
    e.preventDefault();
    const username = usernameRef.current.value;
    const password = passwordRef.current.value;
    console.log(username, password);
   
  }

  return (
    <>
     <h1>UnController Component</h1>
     <form action="" method="post" onSubmit={handleForm}>
      <input type="text" name="username" id="username" placeholder="Username" /><br /> <br />
      <input type="password" name="password" id="password"  placeholder="Password" /> <br /> <br />
      <input type="submit" value="Login" />
     </form>

     <hr />

     <h1>UnController Component with useRef</h1>
     <form action="" method="post" onSubmit={handleFormRef}>
      <input type="text" name="username" ref={usernameRef} id="username" placeholder="Username" /><br /> <br />
      <input type="password" name="password" ref={passwordRef} id="password"  placeholder="Password" /> <br /> <br />
      <input type="submit" value="Login" />
     </form>
    </>
  )
}

export default App

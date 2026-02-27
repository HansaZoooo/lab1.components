import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
//import Hello from './components/Hello';
//import Goodbye from './components/Goodbye';
import About from './components/About';
import './App.css';

function Home() {
  return (
    <div>
      <h1>Main page</h1>
      <p>Welcome!</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
    <nav>
      <Link to="/">Main</Link>
      <Link to="about">Above us</Link>
    </nav>

    <Routes>
      <Route path="/" element={<Home />}></Route>
      <Route path="/about" element={<About />}></Route>    
    </Routes>
    </BrowserRouter>
  );
}
export default App;

//function App() {
  //return (
    //<div>
      //<Hello />
      //<Goodbye />
    //</div>
 // );
//}

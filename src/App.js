import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
//import Hello from './components/Hello';
//import Goodbye from './components/Goodbye';
import About from './components/About';
import './App.css';
import styled from "styled-components";


// styled components
const Container = styled.div`
  font-family: Arial, sans-serif;
  padding: 20px;
`;

const Nav = styled.nav`
  margin-bottom: 20px;
`;

const NavLink = styled(Link)`
  margin-right: 15px;
  text-decoration: none;
  color: darkblue;

  &:hover {
    text-decoration: underline;
  }
`;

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
      <Container>

        <Nav>
          <NavLink to="/">Main</NavLink>
          <NavLink to="/about">Above us</NavLink>
        </Nav>

        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/about" element={<About />}></Route>
        </Routes>

      </Container>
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

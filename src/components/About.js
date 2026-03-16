import { useState } from 'react';
import { AboutContainer, AboutTitle, AboutText, Button } from '../pages/About.styles.js';
import Goodbye from './Goodbye.js';
import Hello from './Hello.js';

function About(){
    const [text, setText] = useState('This is page about our site!');
    const [isHello, setIsHello] = useState(true);
    const [counter, setCounter] = useState(0);
     
    const handleClick = () => {
    setText('Текст змінився!');

   
  };

    const handleTogle = () => {
        setIsHello(!isHello);
      };

    const handleCounter = () => {
        setCounter((prev) => prev+1)
    } 
    console.log(counter);
    
    return(
        <AboutContainer>
            <AboutTitle>About us</AboutTitle>
            <AboutText>
                {text} 
                {counter}
            </AboutText>
            <Button onClick={handleClick}>Змінити текст</Button>
            <Button onClick={handleTogle}>Змінити стан</Button>
            <Button onClick={handleCounter}>Порахувати к-сть натискань</Button>
            {isHello ? <Hello /> : <Goodbye /> }
            
        </AboutContainer>
    );
}

export default About;









//function About(){
    //return (
     //   <div>
      //      <h1>Про нас</h1>
       //     <p>Це сторінка про наш сайт</p>
       // </div>
 //   );
//}
//export default About;
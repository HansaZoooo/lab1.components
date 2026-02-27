import { useState } from 'react';
import { AboutContainer, AboutTitle, AboutText, Button } from '../pages/About.styles.js';

function About(){
    const [text, setText] = useState('This is page about our site!');
     
    const handleClick = () => {
    setText('Текст змінився!');
  };

    return(
        <AboutContainer>
            <AboutTitle>About us</AboutTitle>
            <AboutText>
                {text}
            </AboutText>
            <Button onClick={handleClick}>Змінити текст</Button>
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
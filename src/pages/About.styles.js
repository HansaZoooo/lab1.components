import styled from 'styled-components';

export const AboutContainer = styled.div `
    padding: 20px;
    background-color: pink;
    min-height: 80 vh;
`;

export const AboutTitle = styled.h1 `
    color: yellow;
    font-size: 32px;
    margin-botton: 10 px;
`
export const AboutText = styled.p `
    color: green;
    font-size: 15px;
    line-height: 1.6;
`
export const Button = styled.button`
  padding: 10px 15px;
  margin-top: 15px;
  background-color: green;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;

  &:hover {
    background-color: blue;
  }
`;
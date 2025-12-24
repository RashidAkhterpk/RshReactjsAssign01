// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <div>
    <h2><u>Image</u></h2>
    <img src="\vite.svg" alt="Image not found" height={100} />
    <img src="reactjs-inner.svg" height={100} alt="" />
    <h2><u>Heading</u></h2>
    <h1>Reacctjs Class 01</h1>
    <h2><u>Paragraph</u></h2>
    <p>The religion of Islam originated in Mecca c. 610 CE. Muslims believe this is when Muhammad 
      received his first revelation. By the time of his death, most of the Arabian Peninsula had 
      converted to Islam.</p><br />
    <h2><u>Table</u></h2>
    <table border={2}>
      <tr>
        <td>Apple</td>
        <td>Mango</td>
        <td>Strawberry</td>
        <td>Banana</td>
        <td>Blueberry</td>
      </tr>
      <tr>
        <td>Potato</td>
        <td>Tomato</td>
        <td>Onion</td>
        <td>Cabbage</td>
        <td>Brinjal</td>
      </tr>
    </table>
    <h2><u>List</u></h2>
    <ul>
      <li>Cricket</li>
    <li>Hockey</li>
    <li>Football</li>
    <li>Tennis</li>
    <li>Basketball</li>
    </ul>
  </div>
);

// let Header = () => {
//   return("Header Component")
// }

// let Footer = () => {
//   return("Footer Component")
// }

// <Header />;

// <Footer />;
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
import PageNo1 from './component/Project/Page1/PageNo1';
import MainPage from "./component/Project/Page2/MainPage/MainPage";
// import Props from "./component/Props"
// import Post from "./node/Post"
// import MovieCard from './Assignment/Moviecard';
// import FrontEnd from "./component/frontEnd/FronEnd"
import PracticeCrud from "./component/frontEnd/PracticeCrud"
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
  {/* <Routing/> */}
  {/* <Buttons/> */}
  {/* <Post/> */}
     {/* <Props/> */}
     {/* <FrontEnd/> */}
     <PracticeCrud/>
{/* <PageNo1/>
<MainPage/> */}

    {/* <UseEffect/> */}

    
  </React.StrictMode>
);
// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();

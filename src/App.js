import './App.css';
import About from './components/About';
import Alert from './components/Alert';
import FormText from './components/FormText';
import Navbar from './components/Navbar';
import React, { useState } from 'react';
// import {
//   BrowserRouter as Router,
//   Route,
//   Routes ,
//  Link
// } from 'react-router-dom'
function App() {
  const [mode, setMode] = useState('light');
  const [btnText, setBtnText] = useState('Enable Dark Mode');
  const [alert, setAlert] = useState('');

  // ✅ Helper function for showing alert
  const showAlert = (message) => {
    setAlert(message);

    // clear after 2.5s
    setTimeout(() => {
      setAlert('');
    }, 1500);
  };

  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = "#004b87";
      setBtnText('Enable Light Mode');
      showAlert('Dark mode has been enabled');
    } else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
      setBtnText('Enable Dark Mode');
      showAlert('Light mode has been enabled');
    }
  };

//   return (
//     <>
//       <Navbar mode={mode} toggleMode={toggleMode} />
//       <Alert alert={alert} />
//       <div className='container'>
//         <FormText label="Enter Text to manipulate" mode={mode} toggleMode={toggleMode} />
//       </div>
//       {/* <About  mode={mode} toggleMode={toggleMode} btnText={btnText}/> */}
//     </>
//   );
// }
  return (
    <>
      <Navbar mode={mode} toggleMode={toggleMode} />
      <Alert alert={alert} />

    <div className='container'>
        <FormText label="Enter Text to manipulate" mode={mode} toggleMode={toggleMode} />
      </div>

    
{/* <About  mode={mode} toggleMode={toggleMode} btnText={btnText}/> */}

   
</>
  );
}
export default App;

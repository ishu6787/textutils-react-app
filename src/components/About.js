//import React, { useState } from 'react'

export default function About(props) {
  // const [mode, setMode] = useState({
  //   color: 'black',
  //   backgroundColor: 'white'
  // })

  // const [btnText, setBtnText] = useState('Enable Dark Mode')

  // const toggleMode = () => {
  //   if (mode.color === 'black') {
  //     setMode({
  //       color: 'white',
  //       backgroundColor: 'black'
  //     })
  //     setBtnText('Enable Light Mode')
  //   } else {
  //     setMode({
  //       color: 'black',
  //       backgroundColor: 'white'
  //     })
  //     setBtnText('Enable Dark Mode')
  //   }
  // }

  return (
    <div className="container my-3" style={{color:props.mode==='light'?'black':'white',backgroundColor:props.mode==='light'?'white':'black'}}>
      <h2>About TextUtils</h2>
      <div className="accordion my-2" id="accordionExample">
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button"
              type="button"
              style={{color:props.mode==='light'?'black':'white',backgroundColor:props.mode==='light'?'white':'black'}}
              data-bs-toggle="collapse"
              data-bs-target="#collapseOne"
              aria-expanded="true"
              aria-controls="collapseOne"
            >
              Analyze Your Text
            </button>
          </h2>
          <div
            id="collapseOne"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body">
              TextUtils helps you analyze your text quickly and efficiently.
              You can convert text between uppercase and lowercase, copy text to
              your clipboard, clear it instantly, and even paste from the
              clipboard directly into the editor.
            </div>
          </div>
        </div>

        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              style={{color:props.mode==='light'?'black':'white',backgroundColor:props.mode==='light'?'white':'black'}}
              data-bs-toggle="collapse"
              data-bs-target="#collapseTwo"
              aria-expanded="false"
              aria-controls="collapseTwo"
            >
              Free to Use
            </button>
          </h2>
          <div
            id="collapseTwo"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body">
              TextUtils is a free tool that anyone can use without sign-up. It
              works right in your browser, with no need to download or install
              anything. Fast, lightweight, and completely free to use.
            </div>
          </div>
        </div>

        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              style={{color:props.mode==='light'?'black':'white',backgroundColor:props.mode==='light'?'white':'black'}}
              data-bs-toggle="collapse"
              data-bs-target="#collapseThree"
              aria-expanded="false"
              aria-controls="collapseThree"
            >
              Browser Compatible
            </button>
          </h2>
          <div
            id="collapseThree"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body">
              TextUtils works on all modern browsers like Chrome, Firefox,
              Safari, and Edge. You can use it on desktops, laptops, and even
              mobile devices to edit and manage your text on the go.
            </div>
          </div>
        </div>
      </div>
      <button
        type="button"
        className="btn btn-primary my-3"
        onClick={props.toggleMode}
      >
        {props.btnText}
      </button>
    </div>
  )
}

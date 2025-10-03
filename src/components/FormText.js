import React,{useState} from 'react'

export default function FormText(props) {
    const [text,setText]=useState('')
    const handleOnChange=(event)=>{
     setText(event.target.value)
    }
    const handleUpClick=()=>{
        let newText=text.toUpperCase()
        setText(newText)
    }
    const handleLowClick=()=>{
        let newText=text.toLowerCase()
        setText(newText)
    }
      const handleClearClick = () => {
    setText('')
  }

  // Copy Text
  const handleCopyClick = () => {
    navigator.clipboard.writeText(text)
    alert('Text copied to clipboard!')
  }
 const handlePasteClick = async () => {
    try {
      const pastedText = await navigator.clipboard.readText()
      setText(text + pastedText) // appends pasted text
    } catch (err) {
      alert('Failed to paste: ' + err)
    }
  }

  return (
    <div>
     
<div className="mb-3">
  <label for="exampleFormControlTextarea1" className="form-label"><h2 style={{color:props.mode==='light'?'black':'white'}}>{props.label}</h2></label>
  <textarea className="form-control" value={text} onChange={handleOnChange} style={{color:props.mode==='light'?'black':'white',backgroundColor:props.mode==='light'?'white':'grey'}} id="exampleFormControlTextarea1" rows="8"></textarea>
</div>
<button className='btn btn-primary mx-2'  onClick={handleUpClick}>Convert to Uppercase</button>
<button className='btn btn-primary mx-2' onClick={handleLowClick}>Convert to Lowercase</button>
<button className='btn btn-primary mx-2' onClick={handleCopyClick}>Copy Text</button>
<button className='btn btn-primary mx-2' onClick={handleClearClick}>Clear Text</button>
<button className='btn btn-primary mx-2' onClick={handlePasteClick}>Paste Text</button>
<h3 style={{color:props.mode==='light'?'black':'white'}}>Your text Summary</h3>
<p  style={{color:props.mode==='light'?'black':'white'}}>{text.split(" ").length} words {text.length} characters</p>
<h3 style={{color:props.mode==='light'?'black':'white'}}>Preview</h3>
<p style={{color:props.mode==='light'?'black':'white'}}>{text}</p>
    </div>
  )
}

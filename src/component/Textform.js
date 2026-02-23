import { useState } from 'react';

import React from 'react'

export default function Textform(props) {
  const handleUpClick = ()=>{
    //console.log("Uppar case was clicked" + text)
    let newText = text.toUpperCase();
    settext(newText)
    props.showAlert("Converted to UpperCase", "Success");
  }
   const handleLoClick = ()=>{
    //console.log("Uppar case was clicked" + text)
    let newText = text.toLowerCase();
    settext(newText)
    props.showAlert("Converted to LowerCase", "Success");

  }
  const handleclearClick = ()=>{
    let newText = '';
    settext(newText)
    props.showAlert("Text Cleared", "Success");

  }
  
  const handleOnChange= (event)=>{
    //console.log("On Change")
    settext(event.target.value);

  }
  const handleCopy = () =>{
         var text = document.getElementById("My Box");
         text.select();
         navigator.clipboard.writeText(text.value);
         props.showAlert("Copy to clipboard", "Success");

  }

  const handleExtraSpaces = () => {
         let newText = text.split(/[ ]+/);
         settext(newText.join(" "))
         props.showAlert("Extra Spaces Removed", "Success");

  }

  const [text, settext] = useState('');
  return (
    <>
    <div className="container" style={{color: props.mode==='dark'?'white':'#042743'}} >
       <div className="mb-3">
        <h1>{props.heading}</h1>
       <textarea className="form-control" value={text} onChange={handleOnChange} style={{backgroundColor: props.mode==='dark'?'grey':'white', color: props.mode==='dark'?'white':'#042743'}} id="My Box" rows="8"></textarea>
       </div>
       <button className="btn btn-primary mx-2" onClick={handleUpClick}> Convert to Uppercase</button>
       <button className="btn btn-primary mx-2" onClick={handleLoClick}> Convert to Lowercase</button>
       <button className="btn btn-primary mx-2" onClick={handleclearClick}> Clear Text</button>
       <button className="btn btn-primary mx-2" onClick={handleCopy}> Copy Text</button> 
       <button className="btn btn-primary mx-2" onClick={handleExtraSpaces}> Remove Extra Spaces </button>


    </div>
    
    <div className="container my-3" style={{color: props.mode==='dark'?'white':'#042743'}}>
    <h1>Your Text Summery</h1>
    <p>{text.split(" ").length} words and {text.length} characters</p>
    <p>{0.008 * text.split(" ").length} Minutes to read</p>
    <h2>Preview</h2>
    <p>{text.length>0?text:"Enter Something in the textbox above to preview it here"}</p>
    </div>
    </> 
  )
}
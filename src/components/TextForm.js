import React, { useState } from 'react'

export default function TextForm(props) {
    
    // UPPERCASE
    const handleUpperClick = () => {
        console.log("Uppercase was clicked" + text);
        let newtext = text.toUpperCase();
        setText(newtext)
    }

    // LOWERCASE
    const handleLowerClick = () => {
        console.log("lowercase was clicked" + text);
        let newtext = text.toLowerCase();
        setText(newtext)
    }

    // LOCALELOWERCASE
    const handleLocaleUpperCaseClick = () => {
        console.log("lowercase was clicked" + text);
        let newtext = text.toLocaleUpperCase();
        setText(newtext)
    }

    // LOCALELOWERCASE
    const handleLocaleLowerCaseClick = () => {
        console.log("LocaleLowerCase was clicked" + text);
        let newtext = text.toLocaleLowerCase();
        setText(newtext)
    }


    const handleOnChange = (event) => {
        console.log("On change");
        setText(event.target.value);
    }


    const [text, setText] = useState('')
  return (
    <>
    <div className="mb-3">
        <h1>{props.heading}</h1>
        <textarea className="form-control" placeholder='Enter your text here' value={text} onChange={handleOnChange} id="text1" rows="10"></textarea>
        <br />
        <div className='d-flex justify-content-between'>
            <button className="btn btn-primary" onClick={handleUpperClick}>Convert to UpperClick</button>
            <button className="btn btn-secondary" onClick={handleLowerClick}>Convert to LowerClick</button>
            <button className="btn btn-info" onClick={handleLocaleUpperCaseClick}>Convert to LocaleUpperCaseClick</button>
            <button className="btn btn-success" onClick={handleLocaleLowerCaseClick}>Convert to LocaleLowerCaseClick</button>
        </div>   
    </div>
    </>
  )
}

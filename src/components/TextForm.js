import React from 'react'

export default function TextForm(props) {
  return (
    <>
    <div className="mb-3">
        <h1>{props.heading}</h1>
        <textarea className="form-control"  id="text1" rows="10"></textarea>
        <br />
        <div className='d-flex justify-content-between'>
            <button className="btn btn-primary">Convert to UpperCase</button>
            <button className="btn btn-secondary">Convert to LowerCase</button>
            <button className="btn btn-success">Convert to UpperCase</button>
            <button className="btn btn-info">Convert to UpperCase</button>
            <button className="btn btn-light">Convert to UpperCase</button>
            <button className="btn btn-dark">Convert to UpperCase</button>
        </div>   
    </div>
    </>
  )
}

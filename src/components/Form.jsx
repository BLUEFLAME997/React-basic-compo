import React, { useState } from 'react'

const Form = ({userData}) => {
  const [name,setName]=useState('');
  const [number,setNumber]=useState('');
  const [profile,setProfile]=useState('');

  const formHandle=(e)=>{
    e.preventDefault();
    const formData={
      name:name,
      ContactNumber:number,
      profile:profile
    }
    userData(formData);
    setName('');
    setNumber('');
    setProfile('');
    console.log("form submited")
  }

  return (
    <div className='form-details'>
      <form onSubmit={(e)=>{
        formHandle(e);
      }}>
        <div className="user-name">
          <label htmlFor="userName">Username: </label>
          <input id='userName' type="text"
          placeholder='Enter name: '
          required
          value={name}
          onChange={(e)=>{
            setName(e.target.value);
          }}/>
        </div>
        <div className="user-contact">
          <label htmlFor="userContact">Contact No: </label>
          <input type="number" placeholder='Enter contact no.: ' required 
          value={number}
          onChange={(e)=>{
            setNumber(e.target.value);
          }}/>
        </div>
        <div className="user-profile">
          <label htmlFor="userPhoto">Profile(url): </label>
          <input type="text" id="userPhoto" placeholder='Enter profile url: ' 
          value={profile}
          required
          onChange={(e)=>{
            setProfile(e.target.value);
          }}/>
        </div>
        <button type='submit'>Submit</button>
      </form>
    </div>
  )
}

export default Form

import React, { useState } from 'react';
import Form from './components/Form';
import Contact_cards from './components/Contact_cards';

const App = () => {
  const [allUsers,setAllUsers]=useState([]);
  const userData=(formdata)=>{

    let newUserData=[...allUsers];
    newUserData.push(formdata);
    setAllUsers(newUserData);

    console.log(newUserData,allUsers);
  }
  return (
    <div className='app'>
      <div className="upper-content">
        <Form userData={userData}/>
      </div>
      <div className="lower-content">
        {
          allUsers.map((elem)=>{
            return <Contact_cards name={elem.name} contact_number={elem.ContactNumber} profile={elem.profile}/>
          })
        }
      </div>
    </div>
  )
}

export default App

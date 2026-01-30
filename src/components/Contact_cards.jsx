import React from 'react'

const Contact_cards = ({name,contact_number,profile}) => {
  return (
    <div className='contact-cards'>
      <div className="profile-image">
        <img src={profile} alt="" />
      </div>
      <div className="user-detail">
        <h3>{name}</h3>
        <p>{contact_number}<i className="ri-arrow-right-up-long-line"></i></p>
      </div>
      <div className="phone-logo">
        <i className="ri-phone-line"></i>
      </div>
    </div>
  )
}

export default Contact_cards

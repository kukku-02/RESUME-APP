import React from 'react'

function Footer() {
  return (
    <div>
      <footer style={{ background: "rgba(44, 104, 186, 1)", color: "white", paddingTop: "10px",marginTop:"" }}>

    <div style={{ textAlign: "center", padding: "18px ", color: "white" }}>
      <h3 style={{ margin: "4px " }}>Contact Us</h3>
      <p style={{ margin: "2px ", fontSize: "16px" }}>
       <span><i className="fa-solid fa-envelope"></i></span> Email: resumebuilder@gmail..com<br />
       <span><i className="fa-solid fa-phone"></i></span> Phone:9876543210
      </p><br />
      <h5 style={{ margin: "4px "}}>Contact With Us</h5>
      <p style={{fontSize:"25px"}}><i className="fa-brands fa-whatsapp"></i>
      <i className="fa-brands fa-instagram"></i>
      <i className="fa-brands fa-linkedin"></i></p>
      <p style={{ margin:"2px" }}>
        Designed & build with <span><i className="fa-solid fa-heart" style={{color:" #ee2b2b"}}></i></span> using React
      </p>
    </div>
    </footer>

    </div>
  )
}

export default Footer

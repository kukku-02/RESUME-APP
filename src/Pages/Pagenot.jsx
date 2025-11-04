
import React from 'react'
import { Link } from 'react-router-dom';



function Pagenot() {
  const backgroundStyle = {
    backgroundImage: "url('https://colorlib.com/wp/wp-content/uploads/sites/2/404-error-template-3.png')",
    backgroundSize: "cover",       
    backgroundPosition: "center", 
    backgroundRepeat: "no-repeat", 
    width: "100%",
    height: "700px",              
    display: "flex",
    justifyContent: "center",     
    alignItems: "center",          
    
  };

  return (
    <div style={backgroundStyle}>
      <Link to={'/'} className=' btn text-light btn-dark' style={{marginTop:"350px"}}>Go To Home</Link>
    </div>
  );
}


export default Pagenot

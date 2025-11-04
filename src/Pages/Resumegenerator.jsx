import { Button } from '@mui/material'
import React from 'react'
import { FaFileAlt } from 'react-icons/fa'
import { LiaFileDownloadSolid } from 'react-icons/lia'
import { Link } from 'react-router-dom'


function Resumegenerator() {
  return (
    <div>
      <div className='row my-5 d-flex justify-content-evenly text-center'>
        <h3 className='text-center my-5'>Create a job-winning Resume in minutes</h3>
        <div className='col-4 border shadow p-5 text-center'>
          <FaFileAlt className='fs-1 my-3 text-primary'/>
          <h4>Add Your I Information</h4>
          <p>Add pre-written example to each section</p>

          <h5>Step 1</h5>
        </div>


        <div className='col-4 border shadow p-5 text-center'>
          <LiaFileDownloadSolid className='fs-1 my-3 text-primary'/>
          <h4>Download Your Resume</h4>
          <p>Download and Start Applying</p>

          <h5>Step 2</h5>
        </div>
        <Link to={'/forms'}>
            <Button  sx={{backgroundColor:"rgba(44, 104, 186, 1)"}} variant='contained' className='my-5'>Let's Start</Button>

        </Link>
          
      </div>
    </div>
  )
}

export default Resumegenerator

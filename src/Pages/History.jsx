import { Box, Paper } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { MdDelete } from "react-icons/md";
import { deleteHistoryAPI, getHistoryAPI } from '../Services/allAPI';

function History() {

  const[resume ,setResume]=useState()

  const getHistory=async()=>{
    try{
      const result=await getHistoryAPI()
      console.log(result);
      setResume(result.data)
      
    }catch(err){
      console.log(error);
      
    }
  }
  useEffect(()=>{          //hooks-it handle data when load the page
    getHistory()
  },[])

  // console.log(resume);

  const handleRemove=async(id)=>{
    try{
      await deleteHistoryAPI(id)
      getHistory()
    }catch(err){
      console.log(err);
      
    }
  }
  
  return (
    <div>
      <div>
        <h1 className='text-center mt-3'>Download Resume History</h1>
        <div className='text-end me-4'>
          <Link to={'/'} style={{marginTop:'-50px'}} className='float-end-me-5 ' >Back</Link>
        </div>
        <Box componenet='section' className='container-fluid'>
          <div className="row">

          {resume?.length>0?resume.map((item,index)=>(
            <div className="col-md-4" key={index}>
              <Paper elevation={3} sx={{my:5,p:5,textAlign:"center"}}>
                  <div className="d-flex align-items-center justify-content-evenly">
                    <h5>Review At: <br />{item?.timeStamp}</h5>
                    <button onClick={()=>handleRemove(item?.id)} className='btn text-danger fs-4 ms-5'><MdDelete/></button>
                  </div>
                  <div className="border rounded p-3">
                    <img className='img-fluid' src={item?.imgUrl} alt="resume" />
                  </div>
              </Paper>
            </div>
          )):<p>Nothing To Display</p>
        } 

            
          </div>
        </Box>
      </div>
    </div>
  )
}

export default History

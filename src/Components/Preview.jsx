import { Box, Divider} from '@mui/material'
import React, { useState } from 'react'
import Paper from '@mui/material/Paper';
import { Link } from 'react-router-dom';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { MdDownloadForOffline } from "react-icons/md";
import { FaHistory } from "react-icons/fa";
import Edit from './Edit';
import { IoMdArrowBack } from "react-icons/io";
import html2canvas from 'html2canvas'
import {jsPDF} from 'jspdf'
import { addDownloadHistory } from '../Services/allAPI';



function Preview({userinput,finish,resumeId,setuserinput}) {
  console.log(userinput);

  const[downloadStatus,setDownloadStatus]=useState(false)

  const downloadCV=async()=>{
    // get element to create screenshot
    const input=document.getElementById('result')
    const canvas=await html2canvas (input,{scale:2})
    const imgUrl=canvas.toDataURL('image/png')

    // jspdf
    const pdf=new jsPDF()
    const pdfWidth=pdf. internal.pageSize.getWidth()
    const pdfHeight=pdf. internal.pageSize.getHeight()
    pdf.addImage(imgUrl,'PNG',0,0,pdfWidth,pdfHeight)
    pdf.save('resume.pdf')

    // getTimeDate
    const localTimeDate=new Date()
    const timeStamp=`${localTimeDate.toLocaleDateString()},${localTimeDate.toLocaleTimeString()}`

    // add history
    try{
      const result=await addDownloadHistory({...userinput,timeStamp,imgUrl})
      console.log(result);
      setDownloadStatus(true)
      
    }catch(err){
      console.log(err);
      
    }
  }
  
  return (
    <div style={{marginTop:'100px'}}>

      
      {userinput.personaldetails.name!=""&&

<div className="flex-column">
        {finish && <div className="d-flex justify-content-end align-itmes-center" >
        {/* download */}
        <button onClick={downloadCV} className='fs-1 btn text-primary'><MdDownloadForOffline /></button>

        {/* edit */}
        <div>
          <Edit resumeId={resumeId} setUpdateResume={setuserinput}/>
        </div>

        {/* history */}
        {downloadStatus &&<>
        <Link to={'/history'} className='fs-1 btn text-primary'><FaHistory /></Link>
        </>}

        {/* back */}
        <Link to={'/resume-generator'} className='btn text-primary fw-1 fs-1'><IoMdArrowBack/></Link>
      </div>}
        <Box
        component="section"
        sx={{
          display: 'flex',
          flexDirection: 'column',
          flexWrap: 'wrap',
          p: 2,
          '& > :not(style)': {
            m: 1,
            width: 'auto',
            minHeight: 128,
            alignItems:"center",
            justifyContent:'center',
            justifyItems:'center',
          }
        }}
      >
        <Paper elevation={5} sx={{ padding: 2 }} id='result'>
          <h3 className='text-center'>Name:{userinput.personaldetails.name}</h3>
          <p className='text-center text-primary'>Job Title:{userinput.personaldetails.jobtitle}</p>
          <div className='text-center p-2'>
            {userinput.personaldetails.email}| {userinput.personaldetails.location} |{userinput.personaldetails.phone}
          </div>
          <p className='text-center'>
            <Link href={userinput.personaldetails.github} underline="hover">Github | </Link>
            <Link href={userinput.personaldetails.linkedIn} underline="hover">LinkedIn | </Link>
            <Link href={userinput.personaldetails.porfolio} underline="hover">Portfolio</Link>
          </p>

          <Divider>Summary</Divider>
          <div className='text-center'>
            <p>{userinput.summary}</p>
          </div>
          <br />
          <Divider>Education</Divider>
          <div className='text-center'>
            <h5>{userinput.eduaction.course}</h5>
          <p><span>{userinput.eduaction.college}</span> | <span>{userinput.eduaction.university}</span> | <span>{userinput.eduaction.year}</span></p>
          
          </div>
          <br />
          <Divider>Professional Experience</Divider>
          <div className='text-center'>
            <h5>{userinput.experience.job}</h5>
          <p><span>{userinput.experience.company}</span> | <span>{userinput.experience.location}</span> | <span>{userinput.experience.duiration}</span></p>
          
          </div>
          <br />
          <Divider>Skills</Divider>
          <br />

          <Stack spacing={2} direction="row" sx={{ flexWrap: "wrap", gap: "10px", padding: "10px" }}>
            {userinput.skills.map(skill=>(
              <Button variant="contained">{skill}</Button>
            ))
              }
          </Stack>
        </Paper>
      </Box>
</div>
}
    </div>
  )
}

export default Preview

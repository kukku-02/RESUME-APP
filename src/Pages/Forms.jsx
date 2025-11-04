
import React, { useState } from 'react'
import Steps from '../Components/Steps'
import Preview from '../Components/Preview'

function Forms() {

  const[userinput,setuserinput]=useState({
    personaldetails:{
      name:'',
      jobtitle:'',
      location:'',
      email:'',
      phone:'',
      github:'',
      linkedIn:'',
      porfolio:''
    },
    eduaction:{
      course:'',
      college:'',
      university:'',
      year:''
    },
    experience:{
      job:'',
      company:'',
      location:'',
      duiration:''
    },
    skills:[],
    summary:''
  })



  const[finish,setfinish]=useState(false)

  const[resumeId,setResumeId]=useState("")
  return (
    <div>
      <div className='row p-5'>
        {
        finish ? <div className="row">
          <div className="col-2"></div>
          <div className="col-8">
            <Preview resumeId={resumeId} userinput={userinput} setuserinput={setuserinput} finish={finish}/>
          </div>
          <div className="col-2"></div>
        </div>:

        <div className='row p-5'>
          <div className="col-6">
        <Steps setResumeId={setResumeId} userinput={userinput} setuserinput={setuserinput} setfinish={setfinish} />
          </div>
          <div className="col-6">
            <Preview userinput={userinput}/>
          </div>
        </div>}
      </div>
    </div>
  )
}

export default Forms

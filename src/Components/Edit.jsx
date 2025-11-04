import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { FaRegEdit } from "react-icons/fa";
import { TextField } from '@mui/material';
import { editResumeAPI, getResumeAPI } from '../Services/allAPI';
import { useFormik } from 'formik';
import { validationSchemas } from './Schemas/Index';





const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 600,
  maxHeight: '80vh',
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
  overflowY: 'auto'
};

function Edit({ resumeId,setUpdateResume }) {
  console.log(resumeId);

  const [activeStep, setActiveStep] = React.useState(0);
  const [userinput, setuserinput] = React.useState({})
  const [userSkill,setUserSkill]=React.useState("")
   

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  // getEditResumeDetails
  const getEditResumeDetails = async () => {
    try {
      const result = await getResumeAPI(resumeId)
      setuserinput(result?.data)
    } catch (err) {
      console.log(err);
    }
  }

  React.useEffect(() => {
    resumeId && getEditResumeDetails()
  }, [resumeId])

  // console.log(userinput);

  // add skills
  const addSkill=()=>{
    if(userSkill){
      if(userinput.skills.includes(userSkill)){
        alert("Skill is already existed , Add another one")
      }
      else{
        setuserinput({...userinput,skills:[...userinput.skills,userSkill]})
      }
    }
  }

  // remove skills
  const removeSkills=(skill)=>{
    setuserinput({...userinput,skills:userinput.skills.filter(item=>item!=skill)})
  }


  // update
  const handleUpdate=async()=>{
    try {
      const result=await editResumeAPI(userinput?.id,userinput)
      console.log(result);
      handleClose()
      setUpdateResume(result?.data)
       swal("Success!", "Resume Updated!", "success");
      
    } catch (err) {
      console.log(err); 
    }
  }



  // formik setup
  const { values, handleBlur, handleChange, handleSubmit, errors, touched } = useFormik({
    initialValues: userinput,
    enableReinitialize: true,
    validationSchema: validationSchemas[activeStep],
    onSubmit: (values, actions) => {
      console.log(values);
      actions.resetForm();
      setuserinput(values);
      handleNext();


    }
  })
  console.log(errors);

  return (
    <div>
      <button onClick={handleOpen} className='fs-1 btn text-primary'><FaRegEdit /></button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2" className='text-center'>
            EDIT DETAILS
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            {/* Personal Details */}
            <h3>Personal Details</h3>
            <div className='d-flex row p-3'>
              <TextField id="standard-basic" label="Full Name" variant="standard"
                onChange={e => setuserinput({ ...userinput, personaldetails: { ...userinput.personaldetails, name: e.target.value } })} value={userinput?.personaldetails?.name}
                onBlur={handleBlur} name="personaldetails.name" />

              <div className="error-container">
                {errors.personaldetails?.name && touched.personaldetails?.name && (
                  <p className="form-error text-danger">{errors.personaldetails.name}</p>
                )}
              </div>


              <TextField id="standard-basic" label="Job TItle" variant="standard"
                onChange={e => setuserinput({ ...userinput, personaldetails: { ...userinput.personaldetails, jobtitle: e.target.value } })} value={userinput?.personaldetails?.jobtitle}
                onBlur={handleBlur} name="personaldetails.jobtitle" />

              <div className="error-container">
                {errors.personaldetails?.jobtitle && touched.personaldetails?.jobtitle && (
                  <p className="form-error text-danger">{errors.personaldetails.jobtitle}</p>
                )}
              </div>

              <TextField id="standard-basic" label="Location" variant="standard"
                value={userinput?.personaldetails?.location}
                onChange={e => setuserinput({ ...userinput, personaldetails: { ...userinput.personaldetails, location: e.target.value } })}
                onBlur={handleBlur}
                name="personaldetails.location" />

              <div className="error-container">
                {errors.personaldetails?.location && touched.personaldetails?.location && (
                  <p className="form-error text-danger">{errors.personaldetails.location}</p>
                )}
              </div>

            </div>

            {/* Contact Details */}
            <h3>Contact Details</h3>
            <div className='d-flex row p-3'>
              <TextField id="standard-basic" label="Email" variant="standard"
                onChange={e => setuserinput({ ...userinput, personaldetails: { ...userinput.personaldetails, email: e.target.value } })} value={userinput?.personaldetails?.email}
                onBlur={handleBlur}
                name="personaldetails.email" />
              <div className="error-container">
                {errors.personaldetails?.email && touched.personaldetails?.email && (
                  <p className="form-error text-danger">{errors.personaldetails.email}</p>
                )}
              </div>

              <TextField id="standard-basic" label="Phone Number" variant="standard"
                onChange={e => setuserinput({ ...userinput, personaldetails: { ...userinput.personaldetails, phone: e.target.value } })} value={userinput?.personaldetails?.phone}
                onBlur={handleBlur}
                name="personaldetails.phone" />

              <div className="error-container">
                {errors.personaldetails?.phone && touched.personaldetails?.phone && (
                  <p className="form-error text-danger">{errors.personaldetails.phone}</p>
                )}
              </div>

              <TextField id="standard-basic" label="Github Profile Link" variant="standard"
                onChange={e => setuserinput({ ...userinput, personaldetails: { ...userinput.personaldetails, github: e.target.value } })} value={userinput?.personaldetails?.github}
                onBlur={handleBlur}
                name="personaldetails.github" />
              <div className="error-container">
                {errors.personaldetails?.github && touched.personaldetails?.github && (
                  <p className="form-error text-danger">{errors.personaldetails.github}</p>
                )}
              </div>

              <TextField id="standard-basic" label="LinkedIn Profile Link" variant="standard"
                onChange={e => setuserinput({ ...userinput, personaldetails: { ...userinput.personaldetails, linkedIn: e.target.value } })} value={userinput?.personaldetails?.linkedIn}
                onBlur={handleBlur}
                name="personaldetails.linkedIn" />
              <div className="error-container">
                {errors.personaldetails?.linkedIn && touched.personaldetails?.linkedIn && (
                  <p className="form-error text-danger">{errors.personaldetails.linkedIn}</p>
                )}
              </div>

              <TextField id="standard-basic" label="Portfolio Link" variant="standard"
                onChange={e => setuserinput({ ...userinput, personaldetails: { ...userinput.personaldetails, porfolio: e.target.value } })} value={userinput?.personaldetails?.porfolio}
                onBlur={handleBlur}
                name="personaldetails.porfolio" />
              <div className="error-container">
                {errors.personaldetails?.porfolio && touched.personaldetails?.porfolio && (
                  <p className="form-error text-danger">{errors.personaldetails.porfolio}</p>
                )}
              </div>

            </div>

            {/* Educational Details */}
            <h3>Educational Details</h3>
            <div className='d-flex row p-3'>
              <TextField id="standard-basic" label="Course Name" variant="standard"
                onChange={e => setuserinput({ ...userinput, eduaction: { ...userinput.eduaction, course: e.target.value } })} value={userinput?.eduaction?.course}
                name="eduaction.course"
                onBlur={handleBlur} />

              <div className="error-container">
                {errors.eduaction?.course && touched.eduaction?.course && (
                  <p className="form-error text-danger">{errors.eduaction.course}</p>
                )}
              </div>


              <TextField id="standard-basic" label="College Name" variant="standard"
                onChange={e => setuserinput({ ...userinput, eduaction: { ...userinput.eduaction, college: e.target.value } })} value={userinput?.eduaction?.college}
                name="eduaction.college"
                onBlur={handleBlur} />

              <div className="error-container">
                {errors.eduaction?.college && touched.eduaction?.college && (
                  <p className="form-error text-danger">{errors.eduaction.college}</p>
                )}
              </div>


              <TextField id="standard-basic" label="University" variant="standard"
                onChange={e => setuserinput({ ...userinput, eduaction: { ...userinput.eduaction, university: e.target.value } })} value={userinput?.eduaction?.university}
                name="eduaction.university"
                onBlur={handleBlur} />

              <div className="error-container">
                {errors.eduaction?.university && touched.eduaction?.university && (
                  <p className="form-error text-danger">{errors.eduaction.university}</p>
                )}
              </div>


              <TextField id="standard-basic" label="Year of Passout" variant="standard"
                onChange={e => setuserinput({ ...userinput, eduaction: { ...userinput.eduaction, year: e.target.value } })} value={userinput?.eduaction?.year}
                name="eduaction.year"
                onBlur={handleBlur} />

              <div className="error-container">
                {errors.eduaction?.year && touched.eduaction?.year && (
                  <p className="form-error text-danger">{errors.eduaction.year}</p>
                )}
              </div>

            </div>

            {/* Professional Details */}
            <h3>Professional Details</h3>
            <div className='d-flex row p-3'>
              <TextField id="standard-basic" label="Job Or Internship" variant="standard"
                onChange={e => setuserinput({ ...userinput, experience: { ...userinput.experience, job: e.target.value } })} value={userinput?.experience?.job}
                name="experience.job"
                onBlur={handleBlur} />
              <TextField id="standard-basic" label="Company Name" variant="standard"
                onChange={e => setuserinput({ ...userinput, experience: { ...userinput.experience, company: e.target.value } })} value={userinput?.experience?.company}
                name="experience.company"
                onBlur={handleBlur} />
              <TextField id="standard-basic" label="Location" variant="standard"
                onChange={e => setuserinput({ ...userinput, experience: { ...userinput.experience, location: e.target.value } })} value={userinput?.experience?.location}
                name="experience.location"
                onBlur={handleBlur} />
              <TextField id="standard-basic" label="Duration" variant="standard"
                onChange={e => setuserinput({ ...userinput, experience: { ...userinput.experience, duiration: e.target.value } })} value={userinput?.experience?.duiration}
                name="experience.duiration"
                onBlur={handleBlur} />

            </div>

            {/* skills */}
            <h3>Skills</h3>

            <div spacing={2} className='d-flex flex-wrap align-items-center justify-content-between'>
              <TextField id="standard-basic" label="Add Skills" variant="standard" onChange={e=>setUserSkill(e.target.value)} value={userSkill}/>
              <Button className='me-3' variant='text' sx={{ maxWidth: '40px' }} onClick={addSkill}>Add</Button>
            </div>

            {/* addaed skills */}
            <h4 className='pt-3'>Add Skills:</h4>
            <div className="d-flex flex-wrap justify-content-flex-start">
              {userinput?.skills?.length > 0 && userinput?.skills.map(skill => (<span className='btn btn-primary d-flex justify-content-center align-items-center'>
                {skill} <Button className='btn text-light fs-5' onClick={()=>removeSkills(skill)}>x</Button></span>))}
            </div>

            {/* Professional Summary */}
            <h3 className='pt-3'>Professional Summary</h3>
            <div className='d-flex row p-3'>
              <TextField
                id='standard-multiline-static'
                label='write a short summary of yourself'
                multiline
                rows={4}
                defaultValue='Eg:I am a Passionate full-stack developer with hands-on experience in React,Node,...'
                variant='standard'
                value={userinput?.summary}
                onChange={e => setuserinput({ ...userinput, summary: e.target.value })}
                name="summary"
                onBlur={handleBlur} />

              <div className="error-container">
                {errors.summary && touched.summary && (
                  <p className="form-error text-danger">{errors.summary}</p>
                )}
              </div>

            </div>
            <div className='text-center'>
              <Button onClick={handleUpdate}>Update</Button>
            </div>

          </Typography>
        </Box>
      </Modal>
    </div>
  )
}

export default Edit

import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import { Stack } from '@mui/material';
import { addResumeAPI } from '../Services/allAPI';
import swal from 'sweetalert';
import { useFormik } from 'formik';
import { validationSchemas } from './Schemas/Index';

function Steps({userinput,setuserinput,setfinish,setResumeId}) {
  // console.log(userinput);

  const userskillsref=React.useRef()
  
  const steps = ['Basic Information', 'Contact Details', 'Education Details','Work Experience','Skills & Certification','Review & Submit'];

  const suggestionSkills=['REACT','ANGULAR','NODE','JAVASCRIPT','GIT','TAILWIND','EXPRESS','MONGODB']
  
  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set());

  const isStepOptional = (step) => {
    return step === 1;
  };

  const isStepSkipped = (step) => {
    return skipped.has(step);
  };

  const handleNext = () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped(newSkipped);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSkip = () => {
    if (!isStepOptional(activeStep)) {
      // You probably want to guard against something like this,
      // it should never occur unless someone's actively trying to break something.
      throw new Error("You can't skip a step that isn't optional.");
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped((prevSkipped) => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  };
  const handleReset = () => {
    setActiveStep(0);
  };


  // add skills
  const addSkill=(inputSkill)=>{
    if(inputSkill){
      if(userinput.skills.includes(inputSkill)){
        alert("Skill is already existed , Add another one")
      }
      else{
        setuserinput({...userinput,skills:[...userinput.skills,inputSkill]})
      }
    }
  }


  // remove skills
  const removeSkills=(skill)=>{
    setuserinput({...userinput,skills:userinput.skills.filter(item=>item!=skill)})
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

  
  
  const renderStepContent=(step)=>{
    switch (step){
      case 0:return(
        <div>
         
          <h3>Personal Details</h3>
          <div className='d-flex row p-3'>
            <TextField id="standard-basic" label="Full Name" variant="standard"
              onChange={e=>setuserinput({...userinput,personaldetails:{...userinput.personaldetails,name:e.target.value}})} value={userinput.personaldetails.name}
              onBlur={handleBlur} name="personaldetails.name"/>

            <div className="error-container">
              {errors.personaldetails?.name && touched.personaldetails?.name && (
                <p className="form-error text-danger">{errors.personaldetails.name}</p>
              )}
            </div>


            <TextField id="standard-basic" label="Job TItle" variant="standard" 
            onChange={e=>setuserinput({...userinput,personaldetails:{...userinput.personaldetails,jobtitle:e.target.value}})} value={userinput.personaldetails.jobtitle}
            onBlur={handleBlur} name="personaldetails.jobtitle" />

                        <div className="error-container">
              {errors.personaldetails?.jobtitle && touched.personaldetails?.jobtitle && (
                <p className="form-error text-danger">{errors.personaldetails.jobtitle}</p>
              )}
            </div>

            <TextField id="standard-basic" label="Location" variant="standard" 
             value={userinput.personaldetails.location}
            onChange={e=>setuserinput({...userinput,personaldetails:{...userinput.personaldetails,location:e.target.value}})}
               onBlur={handleBlur}
              name="personaldetails.location" />

              <div className="error-container">
              {errors.personaldetails?.location && touched.personaldetails?.location && (
                <p className="form-error text-danger">{errors.personaldetails.location}</p>
              )}
            </div>

          </div>
         
        </div>
      )
      case 1:return(
        <div>
          <h3>Contact Details</h3>
          <div className='d-flex row p-3'>
            <TextField id="standard-basic" label="Email" variant="standard" 
            onChange={e=>setuserinput({...userinput,personaldetails:{...userinput.personaldetails,email:e.target.value}})} value={userinput.personaldetails.email}
            onBlur={handleBlur}
              name="personaldetails.email"/>
               <div className="error-container">
              {errors.personaldetails?.email && touched.personaldetails?.email && (
                <p className="form-error text-danger">{errors.personaldetails.email}</p>
              )}
            </div>

            <TextField id="standard-basic" label="Phone Number" variant="standard" 
            onChange={e=>setuserinput({...userinput,personaldetails:{...userinput.personaldetails,phone:e.target.value}})} value={userinput.personaldetails.phone}
            onBlur={handleBlur}
              name="personaldetails.phone"/>

              <div className="error-container">
              {errors.personaldetails?.phone && touched.personaldetails?.phone && (
                <p className="form-error text-danger">{errors.personaldetails.phone}</p>
              )}
            </div>

            <TextField id="standard-basic" label="Github Profile Link" variant="standard" 
            onChange={e=>setuserinput({...userinput,personaldetails:{...userinput.personaldetails,github:e.target.value}})} value={userinput.personaldetails.github}
            onBlur={handleBlur}
              name="personaldetails.github"/>
              <div className="error-container">
              {errors.personaldetails?.github && touched.personaldetails?.github && (
                <p className="form-error text-danger">{errors.personaldetails.github}</p>
              )}
            </div>

            <TextField id="standard-basic" label="LinkedIn Profile Link" variant="standard" 
            onChange={e=>setuserinput({...userinput,personaldetails:{...userinput.personaldetails,linkedIn:e.target.value}})} value={userinput.personaldetails.linkedIn}
            onBlur={handleBlur}
              name="personaldetails.linkedIn"/>
              <div className="error-container">
              {errors.personaldetails?.linkedIn && touched.personaldetails?.linkedIn && (
                <p className="form-error text-danger">{errors.personaldetails.linkedIn}</p>
              )}
            </div>

            <TextField id="standard-basic" label="Portfolio Link" variant="standard" 
            onChange={e=>setuserinput({...userinput,personaldetails:{...userinput.personaldetails,porfolio:e.target.value}})} value={userinput.personaldetails.porfolio}
            onBlur={handleBlur}
              name="personaldetails.porfolio"/>
              <div className="error-container">
              {errors.personaldetails?.porfolio && touched.personaldetails?.porfolio && (
                <p className="form-error text-danger">{errors.personaldetails.porfolio}</p>
              )}
            </div>


          </div>
        </div>
      )
      case 2:return(
        <div>
          <h3>Educational Details</h3>
          <div className='d-flex row p-3'>
            <TextField id="standard-basic" label="Course Name" variant="standard"
             onChange={e=>setuserinput({...userinput,eduaction:{...userinput.eduaction,course:e.target.value}})} value={userinput.eduaction.course}
             name="eduaction.course"
              onBlur={handleBlur} />

              <div className="error-container">
              {errors.eduaction?.course && touched.eduaction?.course && (
                <p className="form-error text-danger">{errors.eduaction.course}</p>
              )}
            </div>


            <TextField id="standard-basic" label="College Name" variant="standard" 
            onChange={e=>setuserinput({...userinput,eduaction:{...userinput.eduaction,college:e.target.value}})} value={userinput.eduaction.college}
            name="eduaction.college"
              onBlur={handleBlur}/>

              <div className="error-container">
              {errors.eduaction?.college && touched.eduaction?.college && (
                <p className="form-error text-danger">{errors.eduaction.college}</p>
              )}
            </div>


            <TextField id="standard-basic" label="University" variant="standard" 
            onChange={e=>setuserinput({...userinput,eduaction:{...userinput.eduaction,university:e.target.value}})} value={userinput.eduaction.university}
            name="eduaction.university"
              onBlur={handleBlur}/>

              <div className="error-container">
              {errors.eduaction?.university && touched.eduaction?.university && (
                <p className="form-error text-danger">{errors.eduaction.university}</p>
              )}
            </div>


            <TextField id="standard-basic" label="Year of Passout" variant="standard" 
            onChange={e=>setuserinput({...userinput,eduaction:{...userinput.eduaction,year:e.target.value}})} value={userinput.eduaction.year}
            name="eduaction.year"
              onBlur={handleBlur}/>

              <div className="error-container">
              {errors.eduaction?.year && touched.eduaction?.year && (
                <p className="form-error text-danger">{errors.eduaction.year}</p>
              )}
            </div>


           
          </div>
        </div>
      )
      case 3:return(
        <div>
          <h3>Professional Details</h3>
          <div className='d-flex row p-3'>
            <TextField id="standard-basic" label="Job Or Internship" variant="standard" 
            onChange={e=>setuserinput({...userinput,experience:{...userinput.experience,job:e.target.value}})} value={userinput.experience.job}
             name="experience.job"
              onBlur={handleBlur}/>
            <TextField id="standard-basic" label="Company Name" variant="standard" 
            onChange={e=>setuserinput({...userinput,experience:{...userinput.experience,company:e.target.value}})} value={userinput.experience.company}
            name="experience.company"
              onBlur={handleBlur}/>
            <TextField id="standard-basic" label="Location" variant="standard" 
            onChange={e=>setuserinput({...userinput,experience:{...userinput.experience,location:e.target.value}})} value={userinput.experience.location}
            name="experience.location"
              onBlur={handleBlur}/>
            <TextField id="standard-basic" label="Duration" variant="standard" 
            onChange={e=>setuserinput({...userinput,experience:{...userinput.experience,duiration:e.target.value}})} value={userinput.experience.duiration}
            name="experience.duiration"
              onBlur={handleBlur}/>
           
          </div>
        </div>
      )
      case 4:return(
        <div>
          <h3>Skills</h3>
          <Box sx={{width:"100%"}}>
            <Stack spacing={2}>
                {/* <TextField id="standard-basic" label="Add Skills" variant="standard" /> */}
                <div className="error-container">
      {errors.skills && touched.skills && (
        <p className="form-error text-danger">{errors.skills}</p>
      )}
    </div>

                <input ref={userskillsref} type="text" className='form-control' placeholder='Add Skills' />
                <Button onClick={()=>addSkill(userskillsref.current.value)} className='me-3' variant='text' sx={{maxWidth:'40px'}}>Add</Button>
            </Stack>
            <div>
              <h5>Suggestions:</h5>
              <div className="d-flex flex-wrap justify-content-flex-start">
                {
                  suggestionSkills.map(skills=>(
                    <Button onClick={()=>addSkill(skills)} className='m-1' variant='outlined'>{skills}</Button>
                  ))
                }
              </div>
            </div>
            <div>
              <h5>Add Skills:</h5>
              <div className="d-flex flex-wrap justify-content-evenly">
               {
                userinput.skills.length>0?userinput.skills.map(skill=>(
                  <span className='btn btn-primary d-flex justify-content-center align-items-center m-2'>
                {skill} <Button className='btn text-light fs-5' onClick={()=>removeSkills(skill)}>x</Button></span>
                )):<p>Nothing to Display</p>
                
                }
              </div>
            </div>
          </Box>
        </div>
      )
      case 5:return(
        <div>
          <h3>Professional Summary</h3>
          <div className='d-flex row p-3'>
            <TextField 
            id='standard-multiline-static'
            label='write a short summary of yourself'
            multiline
            rows={4}
            defaultValue='Eg:I am a Passionate full-stack developer with hands-on experience in React,Node,...'
            variant='standard'
            value={userinput.summary}
            onChange={e=>setuserinput({...userinput,summary:e.target.value})}
            name="summary"
              onBlur={handleBlur}/>

              <div className="error-container">
              {errors.summary && touched.summary && (
                <p className="form-error text-danger">{errors.summary}</p>
              )}
            </div>


          </div>
        </div>
      )
    }
  }

  // handleAddResume
  const handleaddResume=async()=>{
    const{name,jobtitle,location}=userinput.personaldetails
    if(name && jobtitle && location){
      try{
        const result=await addResumeAPI(userinput)
        console.log(result);
        setfinish(true)
        swal("Success!", "Resume Created!", "success");
        setResumeId(result.data.id)
        
      }catch(err){
        console.log(err);
        swal("Error!", "Resume Creation Failed!", "success");
        
      }
    }else{
      alert("please fill missing fields")
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
       <Box sx={{ width: '100%' }}>
      <Stepper activeStep={activeStep}>
        {steps.map((label, index) => {
          const stepProps = {};
          const labelProps = {};
          if (isStepOptional(index)) {
            labelProps.optional = (
              <Typography variant="caption">Optional</Typography>
            );
          }
          if (isStepSkipped(index)) {
            stepProps.completed = false;
          }
          return (
            <Step key={label} {...stepProps}>
              <StepLabel {...labelProps}>{label}</StepLabel>
            </Step>
          );
        })}
      </Stepper>
      {activeStep === steps.length ? (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>
            All steps completed - you&apos;re finished
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
            <Box sx={{ flex: '1 1 auto' }} />
            <Button onClick={handleReset}>Reset</Button>
          </Box>
        </React.Fragment>
      ) : (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
          
          {renderStepContent(activeStep)}

          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
            <Button
              color="inherit"
              disabled={activeStep === 0}
              onClick={handleBack}
              sx={{ mr: 1 }}
            >
              Back
            </Button>
            <Box sx={{ flex: '1 1 auto' }} />
            {isStepOptional(activeStep) && (
              <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                Skip
              </Button>
            )}
            
              {activeStep === steps.length - 1 ? <Button onClick={handleaddResume}>Finish</Button> : <Button onClick={handleNext}>Next</Button>}
            
          </Box>
        </React.Fragment>
      )}
    </Box>
    </form>
    </div>
  )
}

export default Steps









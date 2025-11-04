import { Button } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'
import "./landingpage.css"

function Landingpage() {
  return (
    <div>
      <section id='bg1'>
      <div className='row pt-5'>

        <div className="col-12 col-md-4"></div>
        <div className="col-12 col-md-4 box py-5 border rounded mt-5 text-center mb-5">
          <h3>Designed to get hired.</h3>
          <h4>Your skills,your story,your next job - all in one .</h4>
          <Link to={'/resume-generator'}>
           <Button  sx={{backgroundColor:"rgba(44, 104, 186, 1)"}} variant='contained'>Make Your Resume</Button>

          </Link>
        </div>
        <div className="col-12 col-md-4"></div>

      </div>
      </section>

      <section className='p-5'>
        <h3 className='text-center'>Tools</h3>
        <div className="row">
          <div className="col-12 col-md-6 p-5">
                 <h4>Resume</h4>   
                  <p>Create unlimited new resumes and easily edit them afterwards.</p>

                <h4>Cover Letters</h4>
                <p>Easily write professional cover letters.</p>

                <h4>Jobs</h4>
                <p>Automatically receive new and relevant job postings.</p>

                <h4>Applications</h4>
                <p>Effortlessly manage and track your job applications in an organized manner.</p>
          </div>
          <div className="col-12 col-md-6 p-5">
            <img width={"70%"} src="https://content-management-files.canva.com/cdn-cgi/image/f=auto,q=70/5799a5c2-bd3d-41d1-8999-530f890a2748/header_resumes2.jpg" alt="" />
        
          </div>
          </div>
      </section>

      <section id='bg2'></section>

      <section>
        <div className="row p-5">
          <h3 className='text-center my-3'>Testimony</h3>

          <div className='col-12 col-md-6'>
             <h4>Trusted by professionals worldwide.</h4>
              <p>At LiveCareer, we don't just help you create résumés — we help you land the job. Whether you're a seasoned professional or just starting out, our tools are designed to get results.</p>
              <p>In fact, users who used LiveCareer reported getting hired an average of 48 days faster.</p>
              <p>Join thousands of job-seekers who’ve fast-tracked their careers with a résumé that truly stands out.</p>
            </div>

            <div className='col-12 col-md-6'>
              <div className="row">
                <div className="col-3">
                  <img src="https://tse4.mm.bing.net/th/id/OIP.UGlKxiZQylR3CnJIXSbFIAHaLL?pid=Api&P=0&h=180" alt="" />
                </div>
                <div className="col-3">
                  <img  src="https://tse2.mm.bing.net/th/id/OIP.O8vv9O4Ku4HvFQyep-NXMAHaLG?pid=Api&P=0&h=180" alt="" />
                </div>
                <div className="col-3">
                  <img src="https://tse4.mm.bing.net/th/id/OIP.ZP-E8ZFH11wb1XSm0dn-5wHaJQ?pid=Api&P=0&h=180" alt="" />
                </div>
                <div className="col-3">
                  <img src="https://tse1.mm.bing.net/th/id/OIP.AwGBn0RaiFXEpXemdj-2LQHaLG?pid=Api&P=0&h=180" alt="" />
                </div>
              </div>

              <div className="row my-3">
                <div className="col-3">
                  <img src="https://tse4.mm.bing.net/th/id/OIP.UGlKxiZQylR3CnJIXSbFIAHaLL?pid=Api&P=0&h=180" alt="" />
                </div>
                <div className="col-3">
                  <img  src="https://tse2.mm.bing.net/th/id/OIP.O8vv9O4Ku4HvFQyep-NXMAHaLG?pid=Api&P=0&h=180" alt="" />
                </div>
                <div className="col-3">
                  <img src="https://tse4.mm.bing.net/th/id/OIP.ZP-E8ZFH11wb1XSm0dn-5wHaJQ?pid=Api&P=0&h=180" alt="" />
                </div>
                <div className="col-3">
                  <img src="https://tse1.mm.bing.net/th/id/OIP.AwGBn0RaiFXEpXemdj-2LQHaLG?pid=Api&P=0&h=180" alt="" />
                </div>
              </div>


              {/* <div className="row">
                <div className="col-3">
                  <img src="https://tse4.mm.bing.net/th/id/OIP.UGlKxiZQylR3CnJIXSbFIAHaLL?pid=Api&P=0&h=180" alt="" />
                </div>
                <div className="col-3">
                  <img  src="https://tse2.mm.bing.net/th/id/OIP.O8vv9O4Ku4HvFQyep-NXMAHaLG?pid=Api&P=0&h=180" alt="" />
                </div>
                <div className="col-3">
                  <img src="https://tse4.mm.bing.net/th/id/OIP.ZP-E8ZFH11wb1XSm0dn-5wHaJQ?pid=Api&P=0&h=180" alt="" />
                </div>
                <div className="col-3">
                  <img src="https://tse1.mm.bing.net/th/id/OIP.AwGBn0RaiFXEpXemdj-2LQHaLG?pid=Api&P=0&h=180" alt="" />
                </div>
              </div> */}
            </div>
        </div>
      </section>
    </div>
  )
}

export default Landingpage

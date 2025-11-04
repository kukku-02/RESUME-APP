import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import { Link } from 'react-router-dom';


function Header() {
  return (
    <div>
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static">
          <Toolbar>
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="menu"
              sx={{ mr: 2 }}
            >
              <img width='40px' src="https://png.pngtree.com/png-vector/20190420/ourmid/pngtree-vector-resume-icon-png-image_967655.jpg" alt="" />
            </IconButton>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bolder' }}>
              <Link to={'/'} style={{textDecoration:'none' ,color:'whitesmoke'}}>Resume-Builder</Link>
            </Typography>
            <Tooltip title='A Resume Builder App is an essential tool for job seekers looking to create polished and effective resumes. By combining ease of use with professional design options, these apps empower users to present their qualifications confidently and increase their chances of landing job interviews.'>
              <Button color="inherit">About Us</Button>
            </Tooltip>
          </Toolbar>
        </AppBar>
      </Box>
    </div>
  )
}

export default Header

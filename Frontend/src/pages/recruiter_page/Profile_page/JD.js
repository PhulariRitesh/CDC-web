import React, { useState } from 'react';
import { makeStyles } from '@material-ui/core/styles';
import { Divider, Box, Grid, Typography, TextField } from '@material-ui/core';
import { Stack, Button } from '@mui/material';
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import RowRadioButtonsGroup from '../../../global-components/Radiobutton';
import IconButton from '@mui/material/IconButton';
import ClearIcon from '@mui/icons-material/Clear';
import ButtonGroup from '../../../global-components/ButtonGroup';
import useMediaQuery from '@mui/material/useMediaQuery';
import { validateTextField } from '../../../global-components/Validate';
import { useForm } from 'react-hook-form';
import { toast, ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import { useEffect } from 'react';



const useStyles = makeStyles(theme => ({
  formContainer: {
    padding: theme.spacing(5),
    borderRadius: 10,
    backgroundColor: '#F0F4FE'
  },
  saveButton: {
    marginTop: theme.spacing(2),
    marginLeft: '20.76vw',
    borderRadius: '10px',
    color: '#FFFFFF',
  },
  nextButton: {
    marginTop: theme.spacing(2),
    marginLeft: '3.56vw',
    color: '#FFFFFF',
    borderRadius: '10px',
    backgroundColor: 'green',
  },
  datePicker: {
    backgroundColor: '#FFFFFF',
    borderRadius: '4px',
    width: '23.35vw',
    '& input': { backgroundColor: '#FFFFFF' },
  },
  title: { fontSize:'16px', color:'#6F7492' }
}));

const inputStyle = {
  height: '5.76vh',
  width: '38.59vw',
  marginBottom: '20px',
  backgroundColor: '#FFFFFF',
};

const inputStyle1 = {
  height: '14.423vh',
  width: '63.75vw',
  marginBottom: '20px',
  backgroundColor: '#FFFFFF',
};

const inputStyle2 = {
  height: '5.76vh',
  width: '23.35vw',
  marginBottom: '20px',
  backgroundColor: '#FFFFFF',
};

const inputStyle3 = {
  height: '3.37vh',
  width: '4.92vw',
  marginBottom: '20px',
  marginLeft: '2.34vw',
  backgroundColor: '#FFFFFF',
};

const asterisk = { color: 'red' };

const JD = ({ jobid,onclose, onButton, onButton1, onButton2, onButton3 }) => {

  const classes = useStyles();

  // Local state only (no Redux)
  const [textFieldValue1, setTextFieldValue1] = useState('');
  const [textFieldValue2, setTextFieldValue2] = useState('');
  const [textFieldValue3, setTextFieldValue3] = useState('');
  const [textFieldValue4, setTextFieldValue4] = useState('');
  const [bondtype, setbondtype] = useState('');
  const [date, setdate] = useState('');
  const [numberofHires, setnofHires] = useState(0);
  const [workingdays, setworkingdays] = useState(0);
  const [T, setT] = useState(true);

  useEffect(() => {
  const fetchJD = async () => {
    try {  // or get from props or route params
      const res = await fetch(`http://localhost:5000/api/recruiter/job/getDescription/${jobid}`);
      const data = await res.json();

      if (data.success && data.job) {
        setTextFieldValue1(data.job.jobRole || "");
        setTextFieldValue2(data.job.jobDesignation || "");
        setTextFieldValue3(data.job.jobDescription || "");
        setTextFieldValue4(data.job.jobLocation || "");
        setbondtype(data.job.bondType || "");
        setdate(data.job.joiningDate || "");
        setnofHires(data.job.expectedNumberOfHires || 0);
        setworkingdays(data.job.numberOfWorkingWeekdays || 0);
      }
    } catch (error) {
      console.error("Error loading JD info", error);
    }
  };

  fetchJD();
}, []);


  // Form validation
  const form = useForm();
  const { register, handleSubmit } = form;


  const validateForm = () => {
  if (!textFieldValue1.trim()) return false;
  if (!textFieldValue2.trim()) return false;
  if (!textFieldValue3.trim()) return false;
  if (!textFieldValue4.trim()) return false;

  return true;
};


const handleFormSubmit = async (data) => {
  try {
    const formData = {
      jobRole: data.jobRole,
      jobDesignation: data.jobDesignation,
      jobDescription: data.jobDescription,
      jobLocation: data.jobLocation,
      bondType: data.bondType,
      joiningDate: data.joiningDate,
      expectedNumberOfHires: data.expectedNumberOfHires,
      numberOfWorkingWeekdays: data.numberOfWorkingWeekdays,
      jobid: data.jobid
    };

    const jobid = "job1"


    const response = await fetch(
      `http://localhost:5000/api/recruiter/job/updateDescription/${jobid}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      }
    );

    const responseData = await response.json();

    if (!responseData.success) {
      toast.error(responseData.message);
    } else {
      toast.success(responseData.message);
    }
  } catch (err) {
    console.error(err);
  }
};


const handleSaveChanges = () => {
  if (!validateForm()) {
    toast.error("Please fill all required fields");
    return;
  }

  const data = {
    jobRole: textFieldValue1,
    jobDesignation: textFieldValue2,
    jobDescription: textFieldValue3,
    jobLocation: textFieldValue4,
    bondType: bondtype,
    joiningDate: date,
    expectedNumberOfHires: numberofHires,
    numberOfWorkingWeekdays: workingdays,
    jobid: "123"
  };

  handleFormSubmit(data);
  setT(false); // enable Save & Next
};

const handleSaveNext = () => {
  if (!validateForm()) {
    toast.error("Please fill all required fields");
    return;
  }

  const data = {
    jobRole: textFieldValue1,
    jobDesignation: textFieldValue2,
    jobDescription: textFieldValue3,
    jobLocation: textFieldValue4,
    bondType: bondtype,
    joiningDate: date,
    expectedNumberOfHires: numberofHires,
    numberOfWorkingWeekdays: workingdays,
    jobid: "123"
  };

  handleFormSubmit(data);

  onButton(true);  // 👈 this opens EC.js (your navigation trigger)
};


  return (
    <Stack direction={'column'} mt={{ md: '6.73vh', sm: '15.81vh' }}
      ml={{ md: '14.4vw', sm: '6.81vw' }} height={{ md: '86.53vh', sm: '76.53vh' }}
      width={{ md: '71.875vw', sm: '85.5vw' }} className={classes.formContainer}>

      {/* Title Bar */}
      <Stack direction={'row'} mb={2} justifyContent={'space-between'}>
        <Typography><b>JOB ROLE 1</b></Typography>
        <IconButton onClick={() => onclose(true)}>
          <ClearIcon fontSize="large" />
        </IconButton>
      </Stack>

      <Grid item style={{ fontFamily: 'poppins', fontSize: '32px', color: '#1E53D7', marginTop: '-25px' }}>
        Job Description
      </Grid>
{/* FORM */}
<Stack
  height={{ md: '53.24vh', sm: '64.24vh' }}
  sx={{
    overflow: 'scroll',
    '&::-webkit-scrollbar': { width: '12px' },
    '&::-webkit-scrollbar-thumb': {
      backgroundColor: '#1E53D740',
      borderRadius: '6px',
    },
  }}
>

  {/* Job Role */}
  <Typography className={classes.title}>
    Job Role <Box component="span" style={asterisk}>*</Box>
  </Typography>
  <TextField
    placeholder="Text"
    value={textFieldValue1}
    onChange={(e) => setTextFieldValue1(e.target.value)}
    InputProps={{ style: inputStyle }}
  />

  {/* Job Designation */}
  <Typography className={classes.title}>
    Job Designation <Box component="span" style={asterisk}>*</Box>
  </Typography>
  <TextField
    placeholder="Text"
    value={textFieldValue2}
    onChange={(e) => setTextFieldValue2(e.target.value)}
    InputProps={{ style: inputStyle }}
  />

  {/* Job Description */}
  <Typography className={classes.title}>
    Job Description <Box component="span" style={asterisk}>*</Box>
  </Typography>
  <TextField
    multiline
    value={textFieldValue3}
    onChange={(e) => setTextFieldValue3(e.target.value)}
    InputProps={{ style: inputStyle1 }}
  />

  {/* Job Location */}
  <Typography className={classes.title}>
    Job Location <Box component="span" style={asterisk}>*</Box>
  </Typography>
  <TextField
    placeholder="Text"
    value={textFieldValue4}
    onChange={(e) => setTextFieldValue4(e.target.value)}
    InputProps={{ style: inputStyle2 }}
  />

  {/* Bond Type */}
  <RowRadioButtonsGroup
    content="Bond:"
    onChange={(e) => setbondtype(e.target.value)}
    selectedValue={bondtype}
  />

  {/* Joining Date */}
  <Typography className={classes.title}>Joining Date</Typography>
  <LocalizationProvider dateAdapter={AdapterDayjs}>
    <DatePicker value={date} onChange={(newVal) => setdate(newVal)} />
  </LocalizationProvider>

  {/* Expected Number of Hires */}
  <Stack direction={'row'} spacing={2}>
    Expected Number of Hires:
    <TextField
      type="number"
      value={numberofHires}
      onChange={(e) => setnofHires(e.target.value)}
      InputProps={{ style: inputStyle3 }}
    />
  </Stack>

  {/* Working Days */}
  <Stack direction={'row'} spacing={2}>
    Number of Working Weekdays:
    <TextField
      type="number"
      value={workingdays}
      onChange={(e) => setworkingdays(e.target.value)}
      InputProps={{ style: inputStyle3 }}
    />
  </Stack>


          {/* Buttons */}
<Button 
  variant="contained" 
  className={classes.saveButton}
  onClick={handleSaveChanges}
  sx={{ backgroundColor: 'blue' }}
>
  Save Changes
</Button>

<Button 
  variant="contained" 
  className={classes.nextButton} 
  disabled={T} 
  onClick={handleSaveNext}
>
  Save & Next
</Button>

      </Stack>

      <Divider />

      {/* Footer Button Group */}
      <ButtonGroup
        onEC={() => onButton(true)}
        onJD={() => onButton1(true)}
        onPD={() => onButton2(true)}
        onSP={() => onButton3(true)}
      />

      <ToastContainer />
    </Stack>
  );
};

export default JD;

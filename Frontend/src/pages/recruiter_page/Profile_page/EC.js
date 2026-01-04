import React, { useState } from 'react';
import { makeStyles } from '@material-ui/core/styles';
import { Typography, TextField, Grid, Box, Button, Divider } from '@material-ui/core';
import RowRadioButtonsGroup from '../../../global-components/Radiobutton';
import RowRadioButtons from '../../../global-components/Radiobutton2';
import IconButton from '@mui/material/IconButton';
import ClearIcon from '@mui/icons-material/Clear';
import MultiSelect from "../../../global-components/Multiselect";
import { Stack } from '@mui/material';
import ButtonGroup1 from '../../../global-components/ButtonGroup1';
import { set } from 'react-hook-form';
import { useEffect } from 'react';


const useStyles = makeStyles(theme => ({
  formContainer: {
    padding: theme.spacing(5),
    borderRadius: 10,
    backgroundColor: '#F0F4FE'
  },
  savechangesButton: {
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
  title: { fontSize: '16px', color: '#6F7492' }
}));

const inputStyle = {
  height: '7.61vh',
  width: '38.59vw',
  marginBottom: '20px',
  backgroundColor: '#FFFFFF'
};

const inputStyle1 = {
  height: '10.53vh',
  width: '63.33vw',
  marginBottom: '20px',
  backgroundColor: '#FFFFFF'
};

const asterisk = { color: 'red' };

const Array1 = [
  { label: "BTech", value: "BTech" },
  { label: "MTech", value: "MTech" },
  { label: "PHD", value: "PHD" }
];

const Array2 = [
  { label: "Computer Science", value: "Computer Science" },
  { label: "Mathematics and Computing", value: "MnC" },
  { label: "Electrical", value: "Electrical" },
  { label: "Mechanical", value: "Mechanical" }
];

const Recruiter_EC = ({ jobid,onclose, onButton, onButton1, onButton2, onButton3 }) => {

  // ------------------- REMOVE REDUX: REPLACE WITH LOCAL STATE --------------------
  const [programs, setPrograms] = useState([]);
  const [branches, setBranches] = useState([]);
  const [cpi, setCpi] = useState("");
  const [other, setOther] = useState("");
  const [yesNo, setYesNo] = useState("");     // Backlogs allowed?
  const [yesNo2, setYesNo2] = useState("");   // Older batch allowed?
  const [T, setT] = useState(true);            // Next button disable

  const classes = useStyles();

  // ---------------------- Handlers replacing Redux dispatch ----------------------
  const handlePrograms = (value) => setPrograms(value);
  const handleBranches = (value) => setBranches(value);
  const handleCpi = (e) => setCpi(e.target.value);
  const handleOther = (e) => setOther(e.target.value);
  const handleYes = (e) => setYesNo(e.target.value);
  const handleYes2 = (e) => setYesNo2(e.target.value);

  useEffect(() => {
  const fetchEC = async () => {
    const res = await fetch(`http://localhost:5000/api/recruiter/job/${jobid}/eligibility`);
    const data = await res.json();

    if (data.success) {
      setPrograms(data.ec.programs || []);
      setBranches(data.ec.branches || []);
      setCpi(data.ec.cpi || "");
      setYesNo(data.ec.backlogsAllowed || "");
      setYesNo2(data.ec.olderBatchAllowed || "");
      setOther(data.ec.otherCriteria || "");
    }
  };
  fetchEC();
}, []);


  const validateEC = () => {
  if (programs.length === 0) {
    alert("Please select at least one program.");
    return false;
  }
  return true;
};

const handleSave = async () => {
  if (!validateEC()) return;

  try {
    const jobid = "job1"; 
    
    const eligibilityData = {
      programs,
      branches,
      cpi,
      backlogsAllowed: yesNo,
      olderBatchAllowed: yesNo2,
      otherCriteria: other
    };

    const response = await fetch(
      `http://localhost:5000/api/recruiter/job/${jobid}/eligibility`,
      {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(eligibilityData)
      }
    );

    const result = await response.json();

    if (result.success) {
      alert("Eligibility criteria saved!");
      setT(false);  // ENABLE Save & Next button
    }
  } catch (error) {
    console.error(error);
  }
};

const handleSaveNext = () => {
  handleSave();
  onButton2(true); 
};


  return (
    <Stack
      direction={'column'}
      mt={{ md: '6.59vh', sm: '15.81vh' }}
      ml={{ md: '16.4vw', sm: '5.81vw' }}
      height={{ md: '88.29vh', sm: '78.29vh' }}
      width={{ md: '71.64vw', sm: '81.64vw' }}
      className={classes.formContainer}
    >
      {/* HEADER */}
      <Stack direction={'row'} mb={2} justifyContent={'space-between'}>
        <Typography><b>JOB ROLE 1</b></Typography>

        <IconButton onClick={() => onclose(true)}>
          <ClearIcon fontSize='large' />
        </IconButton>
      </Stack>

      <Grid item style={{ fontFamily: 'poppins', fontSize: '32px', color: '#1E53D7', marginTop: '-45px' }}>
        Eligibility Criteria
      </Grid>

      {/* SCROLL FORM AREA */}
      <Stack height={'53.24vh'}
        sx={{
          overflow: 'scroll',
          WebkitOverflowScrolling: 'touch',
          '&::-webkit-scrollbar': { width: '12px' },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: '#1E53D740',
            borderRadius: '6px'
          },
        }}
      >
        {/* PROGRAMS */}
        <Grid item>
          <Typography variant="h2" className={classes.title}>
            Programs <Box component="span" style={asterisk}>*</Box>
          </Typography>

          <MultiSelect
            items={Array1}
            placeholder="Text"
            value={programs}
            onChange={handlePrograms}
          />
        </Grid>

        {/* BRANCH */}
        <Grid item>
          <Typography variant="h2" className={classes.title}>Branch</Typography>

          <MultiSelect
            items={Array2}
            placeholder="Text"
            value={branches}
            onChange={handleBranches}
          />
        </Grid>

        {/* CPI */}
        <Grid item>
          <Typography variant="h2" className={classes.title}>CPI</Typography>
          <TextField
            placeholder="Text"
            value={cpi}
            onChange={handleCpi}
            variant="outlined"
            InputProps={{ style: inputStyle }}
          />
        </Grid>

        {/* BACKLOGS RADIO */}
        <RowRadioButtonsGroup
          content="Can students with backlogs apply?"
          variable="No. of Backlogs allowed:"
          value={yesNo}
          onchange={handleYes}
        />

        {/* OLDER BATCHES RADIO */}
        <RowRadioButtons
          content="Can students of older batches (not 2024) apply?"
          value={yesNo2}
          onChange={handleYes2}
        />

        {/* ANY OTHER CRITERIA */}
        <Grid item>
          <Typography variant="h4" className={classes.title}>Any Other Criteria</Typography>

          <TextField
            label="Text"
            multiline
            variant="outlined"
            value={other}
            onChange={handleOther}
            InputProps={{ style: inputStyle1 }}
          />
        </Grid>

        {/* BUTTONS */}
        <Grid item>
<Button variant="contained" sx={{ backgroundColor: 'blue' }} className={classes.savechangesButton} onClick={handleSave}>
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

        </Grid>

      </Stack>

      <Divider /><br />

      <ButtonGroup1
        onEC={() => onButton(true)}
        onJD={() => onButton1(true)}
        onSP={() => onButton3(true)}
        onPD={() => onButton2(true)}
      />
    </Stack>
  );
};

export default Recruiter_EC;

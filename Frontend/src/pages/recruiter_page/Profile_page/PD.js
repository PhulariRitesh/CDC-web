import { Typography, TextField, IconButton, Box, Stack, Grid, Button, Divider } from "@mui/material";
import { useState } from "react";
import ClearIcon from '@mui/icons-material/Clear';
import ButtonGroup2 from '../../../global-components/ButtonGroup2';
import { makeStyles } from '@material-ui/core/styles';
import { set } from "react-hook-form";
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
    color: '#FFFFFF'
  },
  nextButton: {
    marginTop: theme.spacing(2),
    marginLeft: '3.56vw',
    color: '#FFFFFF',
    borderRadius: '10px',
    backgroundColor: 'green'
  },
  title: { fontSize: '16px', color: '#6F7492' }
}));

export default function PackageDetails({ jobid, onclose, onButton, onButton1, onButton2, onButton3 }) {

  const classes = useStyles();

  // Remove Redux → Replace with local state
  const [bCtc, setBCtc] = useState("");
  const [bDescription, setBDescription] = useState("");

  const [mCtc, setMCtc] = useState("");
  const [mDescription, setMDescription] = useState("");

  const [pCtc, setPCtc] = useState("");
  const [pDescription, setPDescription] = useState("");

  const [T, setT] = useState(true);

  // Modals navigation
  const handleBUTTON = () => onclose(true);
  const handlebutton = () => onButton(true);
  const handlebutton1 = () => onButton1(true);
  const handlebutton2 = () => onButton2(true);
  const handlebutton3 = () => onButton3(true);

  // Save handlers
  const handleSaveChanges = () => {
  handleSave();
  setT(false);
};

  const handleSaveandNext = () => {
    setT(false);
    handlebutton3(); // move to SP
  };
useEffect(() => {
  const fetchPD = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/recruiter/job/${jobid}/package`);
      const data = await res.json();
      
      if (data.success && data.packages) {
        setBCtc(data.packages.BTech?.ctc || "");
        setBDescription(data.packages.BTech?.description || "");
        setMCtc(data.packages.MTech?.ctc || "");
        setMDescription(data.packages.MTech?.description || "");
        setPCtc(data.packages.PHD?.ctc || "");
        setPDescription(data.packages.PHD?.description || "");
      }
    } catch (err) {
      console.error(err);
    }
  };

  fetchPD();
}, [jobid]);

  const handleSave = async () => {
  try {
    
    const packageData = {
      packages: {
        BTech: { ctc: bCtc, description: bDescription },
        MTech: { ctc: mCtc, description: mDescription },
        PHD: { ctc: pCtc, description: pDescription }
      }
    };

    const response = await fetch(`http://localhost:5000/api/recruiter/job/${jobid}/package`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(packageData)
    });

    const result = await response.json();
    if (result.success) {
      alert('Package details saved!');
      setT(false);
    }
  } catch (error) {
    console.error('Error saving package:', error);
  }
};

  return (
    <>
      <Stack
        direction={'column'}
        mt={{ md: '6.73vh', sm: '15.81vh' }}
        ml={{ md: '14.4vw', sm: '5.81vw' }}
        height={{ md: '86.53vh', sm: '76.53vh' }}
        width={{ md: '71.875vw', sm: '85.5vw' }}
        className={classes.formContainer}
      >
        {/* Header */}
        <Stack direction={'row'} mb={2} justifyContent={'space-between'}>
          <Typography><b>JOB ROLE 1</b></Typography>
          <IconButton onClick={handleBUTTON}>
            <ClearIcon fontSize='large' />
          </IconButton>
        </Stack>

        <Grid item style={{ fontFamily: 'poppins', fontSize: '32px', color: '#1E53D7', marginTop: '-25px' }}>
          Package Details
        </Grid>

        {/* Scrollable content */}
        <Stack
          height={{ md: '53.24vh', sm: '64.24vh' }}
          sx={{
            overflow: 'scroll',
            '&::-webkit-scrollbar': { width: '12px' },
            '&::-webkit-scrollbar-thumb': { backgroundColor: '#1E53D740', borderRadius: '6px' }
          }}
        >

          {/* Table header */}
          <Grid item xs={6} textAlign="right">
            <Box height={70}></Box>
          </Grid>

          <Stack direction={'row-reverse'} spacing={{ md: 40, sm: 23 }} mr={{ md: 45, sm: 20 }}>
            <Typography fontSize={{ md: '19px', sm: '19px' }}>Description</Typography>
            <Typography fontSize={{ md: '19px', sm: '19px' }}>CTC</Typography>
          </Stack>

          {/* BTECH row */}
          <Grid container marginTop="10px">
            <Grid xs={2} sm={1} margin="10px" textAlign="center">
              <Typography marginTop="15px" fontSize="17px">BTech</Typography>
            </Grid>

            <Grid xs={3} margin="10px">
              <TextField
                variant="outlined"
                label="Text"
                fullWidth
                value={bCtc}
                onChange={e => setBCtc(e.target.value)}
              />
            </Grid>

            <Grid xs={6} margin="10px">
              <TextField
                variant="outlined"
                label="Text"
                fullWidth
                value={bDescription}
                onChange={e => setBDescription(e.target.value)}
              />
            </Grid>
          </Grid>

          {/* MTECH row */}
          <Grid container marginTop="10px">
            <Grid xs={2} sm={1} margin="10px" textAlign="center">
              <Typography marginTop="15px" fontSize="17px">MTech</Typography>
            </Grid>

            <Grid xs={3} margin="10px">
              <TextField
                variant="outlined"
                label="Text"
                fullWidth
                value={mCtc}
                onChange={e => setMCtc(e.target.value)}
              />
            </Grid>

            <Grid xs={6} margin="10px">
              <TextField
                variant="outlined"
                label="Text"
                fullWidth
                value={mDescription}
                onChange={e => setMDescription(e.target.value)}
              />
            </Grid>
          </Grid>

          {/* PHD row */}
          <Grid container marginTop="10px">
            <Grid xs={2} sm={1} margin="10px" textAlign="center">
              <Typography marginTop="15px" fontSize="17px">PHD</Typography>
            </Grid>

            <Grid xs={3} margin="10px">
              <TextField
                variant="outlined"
                label="Text"
                fullWidth
                value={pCtc}
                onChange={e => setPCtc(e.target.value)}
              />
            </Grid>

            <Grid xs={6} margin="10px">
              <TextField
                variant="outlined"
                label="Text"
                fullWidth
                value={pDescription}
                onChange={e => setPDescription(e.target.value)}
              />
            </Grid>

            <Box height={123}></Box>
          </Grid>

          {/* Buttons */}
          <Grid item>
            <Button
              variant="contained"
              sx={{ backgroundColor: 'blue' }}
              className={classes.savechangesButton}
              onClick={handleSaveChanges}
            >
              Save Changes
            </Button>

            <Button
              variant="contained"
              className={classes.nextButton}
              disabled={T}
              onClick={handleSaveandNext}
            >
              Save & Next
            </Button>
          </Grid>
        </Stack>

        <Divider /><br />

        {/* Footer navigation */}
        <ButtonGroup2
          onEC={handlebutton}
          onJD={handlebutton1}
          onPD={handlebutton2}
          onSP={handlebutton3}
        />
      </Stack>
    </>
  );
}

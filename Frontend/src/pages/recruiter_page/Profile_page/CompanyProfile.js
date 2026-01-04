import React, { useState } from "react";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import { Typography, Link, TextField, Divider, Button, Modal } from "@mui/material";

import RemoveCircleOutlineIcon from "@mui/icons-material/RemoveCircleOutline";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";

import JD from "./JD";
import EC from "./EC";
import SP from "./SP";
import PD from "./PD";


import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";

function CompanyProfile() {


  // -------- Local state replacements for Redux --------
  const [category, setCategory] = useState("");
  const [sector, setSector] = useState("");

  const handleCategoryChange = (e) => setCategory(e.target.value);
  const handleSectorChange = (e) => setSector(e.target.value);

  // -------- Job role button count --------
  const [numberOfButtons, setNumberOfButtons] = useState(1);
  const [selectedJobId, setSelectedJobId] = useState("job1");

  const increment = () => setNumberOfButtons(prev => prev + 1);
  const decrement = () => setNumberOfButtons(prev => Math.max(prev - 1, 0));

  const handleButtonsChange = (event) =>
    setNumberOfButtons(parseInt(event.target.value) || 0);

  // -------- Generate Job Role Buttons --------
  const generateButtons = () => {
    const buttons = [];
    for (let i = 1; i <= numberOfButtons; i++) {
      buttons.push(
        <Button key={i} onClick={handleJDModal} variant="contained">
          Job Role {i}
        </Button>
      );
    }
    return buttons;
  };

  // -------- Responsive UI settings --------
  const theme = useTheme();
  const Desk = useMediaQuery(theme.breakpoints.down("md"));
  const Tab = useMediaQuery(theme.breakpoints.down("sm"));

  let height;
  if (Tab) height = "23vw";
  else if (Desk) height = "7vw";

  const inputStyle = { height: "3.39vh", width: height, borderRadius: "11px", alignItems: "center" };
  const inputStyle1 = { height: "4.3vh", width: height, alignItems: "center" };

  // -------- Modal controls --------
  const [openJD, setJD] = useState(false);
  const [openEC, setEC] = useState(false);
  const [openPD, setPD] = useState(false);
  const [openSP, setSP] = useState(false);

  const closeAll = () => {
    setJD(false); setEC(false); setPD(false); setSP(false);
  };

  const handleJDModal = () => { closeAll(); setJD(true); };
  const handleECModal = () => { closeAll(); setEC(true); };
  const handlePDModal = () => { closeAll(); setPD(true); };
  const handleSPModal = () => { closeAll(); setSP(true); };

  return (
    <>
      {/* ------- MODALS ------- */}
<Modal open={openJD} onClose={closeAll}>
  <JD 
    jobid="job1"
    onclose={closeAll}
    onButton={handleECModal}
    onButton1={handleJDModal}
    onButton2={handlePDModal}
    onButton3={handleSPModal}
  />
</Modal>

<Modal open={openEC} onClose={closeAll}>
  <EC 
    jobid="job1"
    onclose={closeAll}
    onButton={handleECModal}
    onButton1={handleJDModal}
    onButton2={handlePDModal}
    onButton3={handleSPModal}
  />
</Modal>

<Modal open={openPD} onClose={closeAll}>
  <PD 
    jobid="job1"
    onclose={closeAll}
    onButton={handleECModal}
    onButton1={handleJDModal}
    onButton2={handlePDModal}
    onButton3={handleSPModal}
  />
</Modal>

<Modal open={openSP} onClose={closeAll}>
  <SP 
    jobid="job1"
    onclose={closeAll}
    onButton={handleECModal}
    onButton1={handleJDModal}
    onButton2={handlePDModal}
    onButton3={handleSPModal}
  />
</Modal>



      {/* ------- MAIN CONTENT ------- */}
      <Grid
        item
        xs={12}
        md={8}
        sm={12}
        width={{ md: "82.5vw" }}
        justifyContent="center"
        alignItems="center"
        position="absolute"
        left={{ md: "10vw", sm: "4.37vw", xs: "3.75vw" }}
        marginTop={{ md: "-93vh", sm: "12.8vh", xs: "10.8vh" }}
      >
        <Stack direction="column" fontFamily="Poppins">
          
          <Link underline="hover" color="blue">Profile</Link>

          <Typography fontWeight={400} fontSize={{ xs: 16, md: 32 }}>
            Company Details
          </Typography>

          <Typography fontWeight={500} fontSize={20} color="blue">
            Company Name
          </Typography>

          <Typography fontSize={16}>www.website.com</Typography>

          <Typography fontSize={14} mb={4}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit...
          </Typography>

          {/* Category */}
          <Stack direction="row" alignItems="center" spacing={2}>
            <Box component="span">Category:</Box>
            <TextField size="small" value={category} onChange={handleCategoryChange} InputProps={{ style: inputStyle }} />
          </Stack>

          {/* Sector */}
          <Stack direction="row" alignItems="center" spacing={4} mt={1} mb={3}>
            <Box component="span">Sector:</Box>
            <TextField size="small" value={sector} onChange={handleSectorChange} InputProps={{ style: inputStyle }} />
          </Stack>

          <Divider />

          <Typography mt={2} fontSize={{ xs: 16, md: 32 }}>
            Job Application Form
          </Typography>

          {/* Number of job roles */}
          <Stack direction="row" alignItems="center" spacing={1} mt={1} mb={3}>
            <Box component="span">Number of Job roles:</Box>

            <Button onClick={decrement}>
              <RemoveCircleOutlineIcon />
            </Button>

            <TextField size="small" value={numberOfButtons} onChange={handleButtonsChange} InputProps={{ style: inputStyle1 }} />

            <Button onClick={increment}>
              <AddCircleOutlineIcon />
            </Button>
          </Stack>

          {/* Generated buttons */}
          <Stack direction="row" spacing={2}>
            {generateButtons()}
          </Stack>
        </Stack>
      </Grid>
    </>
  );
}

export default CompanyProfile;

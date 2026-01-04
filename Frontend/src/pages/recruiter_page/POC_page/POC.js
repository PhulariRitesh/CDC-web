import { Box, Grid, Typography, Paper, Stack, TextField, Button } from "@mui/material";
import { useState } from "react";

export default function Recruiter_POC() {
  const [pocName, setPocName] = useState("");
  const [pocEmail, setPocEmail] = useState("");
  const [pocPhone, setPocPhone] = useState("");
  const [designation, setDesignation] = useState("");
  
  const handleSave = async () => {
  try {
    const recruiterId = localStorage.getItem('userId');
    
    const pocData = {
      pocName,
      pocEmail,
      pocPhone,
      pocDesignation: designation
    };

    const response = await fetch(`http://localhost:5000/api/recruiter/poc/${recruiterId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(pocData)
    });

    const result = await response.json();
    if (result.success) {
      alert('POC details saved successfully!');
    } else {
      alert('Failed to save POC details');
    }
  } catch (error) {
    console.error('Error saving POC:', error);
    alert('Error saving POC details');
  }
};

  return (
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
      {/* Page Header */}
      <Typography variant="h4" fontWeight={600} sx={{ mb: 1, color: "#1E53D7" }}>
        Recruiter POC Details
      </Typography>

      <Typography variant="body1" sx={{ mb: 3, color: "#555" }}>
        Enter or update your company’s point of contact information.
      </Typography>

      {/* Form Container */}
      <Paper elevation={3} sx={{ p: 3, borderRadius: 3, maxWidth: 700 }}>
        <Stack spacing={3}>
          
          <TextField
            label="POC Name"
            fullWidth
            value={pocName}
            onChange={(e) => setPocName(e.target.value)}
          />

          <TextField
            label="POC Email"
            fullWidth
            value={pocEmail}
            onChange={(e) => setPocEmail(e.target.value)}
          />

          <TextField
            label="POC Phone Number"
            fullWidth
            value={pocPhone}
            onChange={(e) => setPocPhone(e.target.value)}
          />

          <TextField
            label="Designation / Role"
            fullWidth
            value={designation}
            onChange={(e) => setDesignation(e.target.value)}
          />

          <Button
            variant="contained"
            sx={{
              alignSelf: "flex-start",
              textTransform: "none",
              backgroundColor: "#1E53D7",
              ":hover": { backgroundColor: "#163fa5" },
            }}
            onClick={handleSave}
          >
            Save Details
          </Button>
        </Stack>
      </Paper>
    </Grid>
  );
}

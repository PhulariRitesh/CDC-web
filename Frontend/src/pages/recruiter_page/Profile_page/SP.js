import {
  Typography,
  TextField,
  IconButton,
  Box,
  Stack,
  Grid,
  Button,
  FormControl,
  FormControlLabel,
  RadioGroup,
  Radio,
  Checkbox,
  FormGroup,
  MenuItem,
  Divider,
} from "@mui/material";

import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

import ClearIcon from "@mui/icons-material/Clear";
import ButtonGroup3 from "../../../global-components/ButtonGroup3";
import { makeStyles } from "@material-ui/core/styles";

import { useState } from "react";
import { set } from "react-hook-form";
import { useEffect } from "react";

const useStyles = makeStyles((theme) => ({
  formContainer: {
    padding: theme.spacing(5),
    borderRadius: 10,
    backgroundColor: "#F0F4FE",
  },
  savechangesButton: {
    marginTop: theme.spacing(2),
    marginLeft: "20.76vw",
    borderRadius: "10px",
    color: "#FFFFFF",
  },
  nextButton: {
    marginTop: theme.spacing(2),
    marginLeft: "3.56vw",
    color: "#FFFFFF",
    borderRadius: "10px",
    backgroundColor: "green",
  },
}));

export default function SelectionProcess({
  jobid,
  onclose,
  onButton,
  onButton1,
  onButton2,
  onButton3,
}) {
  const classes = useStyles();

  // ---------------------------------------------------------------------
  // 🚀 Local State (Replacing ALL Redux State)
  // ---------------------------------------------------------------------

  const [appDeadline, setAppDeadline] = useState(null);

  const [ppt, setPpt] = useState("No");
  const [pptDate, setPptDate] = useState(null);

  const [resumeShortlist, setResumeShortlist] = useState("No");
  const [resumeDate, setResumeDate] = useState(null);

  const [writtenTest, setWrittenTest] = useState("No");

  const [testTypes, setTestTypes] = useState({
    technical: false,
    aptitude: false,
    caseStudy: false,
    others: false,
  });

  const [testDescription, setTestDescription] = useState("");

  const [groupDiscussion, setGroupDiscussion] = useState("No");

  const [interview, setInterview] = useState("No");

  const [interviewTypes, setInterviewTypes] = useState({
    technical: false,
    aptitude: false,
    hr: false,
    others: false,
  });

  const [interviewDesc, setInterviewDesc] = useState("");

  const [rounds, setRounds] = useState("1");

  // Navigation handlers
  const handleBUTTON = () => onclose(true);
  const handlebutton = () => onButton(true);
  const handlebutton1 = () => onButton1(true);
  const handlebutton2 = () => onButton2(true);
  const handlebutton3 = () => onButton3(true);

const handleSave = async () => {
  try {
    
    const selectionData = {
      applicationDeadline: appDeadline,
      ppt,
      pptDate,
      resumeShortlisting: resumeShortlist,
      resumeShortlistingDate: resumeDate,
      writtenTest,
      testTypes,
      testDescription,
      groupDiscussion,
      interview,
      interviewTypes,
      interviewDescription: interviewDesc,
      rounds
    };

    const response = await fetch(`http://localhost:5000/api/recruiter/job/${jobid}/selection`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(selectionData)
    });

    const result = await response.json();
    if (result.success) {
      alert('Selection process saved!');
    }
  } catch (error) {
    console.error('Error saving selection process:', error);
  }
};

const handleSubmitForm = async () => {
  try {
    // first save the selection process data
    await handleSave();

    alert("Job posting submitted successfully! 🎉");
    onclose(true); // close modal

    // 🔥 OPTIONAL: If backend requires a final submit call, use another endpoint:
    const response = await fetch(`http://localhost:5000/api/recruiter/job/${jobid}/selection`, {
      method: "POST"

    });
    
    const result = await response.json();
    if (result.success) {
      alert("Job posting submitted successfully! 🎉");
      onclose(true); // close modal
    }

  } catch (err) {
    console.error("Final submission failed", err);
  }

};


  return (
    <>
      <Stack
        direction={"column"}
        mt={{ md: "6.73vh", sm: "12.81vh" }}
        ml={{ md: "14.4vw", sm: "5.81vw" }}
        height={{ md: "86.53vh", sm: "76.53vh" }}
        width={{ md: "71.875vw", sm: "85.5vw" }}
        className={classes.formContainer}
      >
        {/* Header */}
        <Stack direction={"row"} mb={2} justifyContent={"space-between"}>
          <Typography>
            <b>JOB ROLE 1</b>
          </Typography>
          <IconButton aria-label="delete" onClick={handleBUTTON}>
            <ClearIcon fontSize="large" />
          </IconButton>
        </Stack>

        <Grid
          item
          style={{
            fontFamily: "poppins",
            fontSize: "32px",
            color: "#1E53D7",
            marginTop: "-25px",
          }}
        >
          Selection Process
        </Grid>

        {/* Scrollable Form */}
        <Stack
          height={{ md: "53.24vh", sm: "64.24vh" }}
          sx={{
            overflow: "scroll",
            "&::-webkit-scrollbar": { width: "12px" },
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: "#1E53D740",
              borderRadius: "6px",
            },
          }}
        >
          {/* Application Deadline */}
          <Grid container marginTop="10px">
            <Grid item xs={3} marginTop="15px">
              <Typography fontSize="17px">Application Deadline</Typography>
            </Grid>
            <Grid item xs={6}>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker value={appDeadline} onChange={setAppDeadline} />
              </LocalizationProvider>
            </Grid>
          </Grid>

          {/* PPT */}
          <Grid container marginTop="10px">
            <Grid item xs={3} marginTop="15px">
              <Typography fontSize="17px">PPT:</Typography>
            </Grid>

            <Grid item xs={4}>
              <RadioGroup
                row
                value={ppt}
                onChange={(e) => setPpt(e.target.value)}
              >
                <FormControlLabel value="Yes" control={<Radio />} label="Yes" />
                <FormControlLabel value="No" control={<Radio />} label="No" />
              </RadioGroup>
            </Grid>

            <Grid item xs={4}>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker value={pptDate} onChange={setPptDate} />
              </LocalizationProvider>
            </Grid>
          </Grid>

          {/* Resume Shortlisting */}
          <Grid container marginTop="10px">
            <Grid item xs={3} marginTop="15px">
              <Typography fontSize="17px">Resume Shortlisting:</Typography>
            </Grid>

            <Grid item xs={4}>
              <RadioGroup
                row
                value={resumeShortlist}
                onChange={(e) => setResumeShortlist(e.target.value)}
              >
                <FormControlLabel value="Yes" control={<Radio />} label="Yes" />
                <FormControlLabel value="No" control={<Radio />} label="No" />
              </RadioGroup>
            </Grid>

            <Grid item xs={4}>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker value={resumeDate} onChange={setResumeDate} />
              </LocalizationProvider>
            </Grid>
          </Grid>

          {/* Written test */}
          <Grid container marginTop="10px">
            <Grid item xs={3} marginTop="8px">
              <Typography fontSize="17px">Written Test</Typography>
            </Grid>

            <Grid item xs={4}>
              <RadioGroup
                row
                value={writtenTest}
                onChange={(e) => setWrittenTest(e.target.value)}
              >
                <FormControlLabel value="Yes" control={<Radio />} label="Yes" />
                <FormControlLabel value="No" control={<Radio />} label="No" />
              </RadioGroup>
            </Grid>
          </Grid>

          {/* Test Type Checkboxes */}
          <Grid container marginTop="10px">
            <Grid item xs={3} marginTop="8px">
              <Typography fontSize="17px">Test Type:</Typography>
            </Grid>

            <Grid item xs>
              <FormGroup row>
                {[
                  ["technical", "Technical"],
                  ["aptitude", "Aptitude"],
                  ["caseStudy", "Case Study"],
                  ["others", "Others"],
                ].map(([key, label]) => (
                  <FormControlLabel
                    key={key}
                    control={
                      <Checkbox
                        checked={testTypes[key]}
                        onChange={(e) =>
                          setTestTypes((prev) => ({
                            ...prev,
                            [key]: e.target.checked,
                          }))
                        }
                      />
                    }
                    label={label}
                  />
                ))}
              </FormGroup>
            </Grid>
          </Grid>

          {/* Test Description */}
          <Grid container marginTop="10px">
            <Grid item xs={3} marginTop="8px">
              <Typography fontSize="17px">Test Description</Typography>
            </Grid>

            <Grid item>
              <TextField
                value={testDescription}
                onChange={(e) => setTestDescription(e.target.value)}
                label="Text"
              />
            </Grid>
          </Grid>

          {/* GD */}
          <Grid container marginTop="10px">
            <Grid item xs={3} marginTop="8px">
              <Typography fontSize="17px">Group Discussion</Typography>
            </Grid>

            <Grid item xs={4}>
              <RadioGroup
                row
                value={groupDiscussion}
                onChange={(e) => setGroupDiscussion(e.target.value)}
              >
                <FormControlLabel value="Yes" control={<Radio />} label="Yes" />
                <FormControlLabel value="No" control={<Radio />} label="No" />
              </RadioGroup>
            </Grid>
          </Grid>

          {/* Interview */}
          <Grid container marginTop="10px">
            <Grid item xs={3} marginTop="8px">
              <Typography fontSize="17px">Interview</Typography>
            </Grid>

            <Grid item xs={4}>
              <RadioGroup
                row
                value={interview}
                onChange={(e) => setInterview(e.target.value)}
              >
                <FormControlLabel value="Yes" control={<Radio />} label="Yes" />
                <FormControlLabel value="No" control={<Radio />} label="No" />
              </RadioGroup>
            </Grid>
          </Grid>

          {/* Interview Type */}
          <Grid container marginTop="10px">
            <Grid item xs={3} marginTop="8px">
              <Typography fontSize="17px">Interview Type:</Typography>
            </Grid>

            <Grid item xs>
              <FormGroup row>
                {[
                  ["technical", "Technical"],
                  ["aptitude", "Aptitude"],
                  ["hr", "HR"],
                  ["others", "Others"],
                ].map(([key, label]) => (
                  <FormControlLabel
                    key={key}
                    control={
                      <Checkbox
                        checked={interviewTypes[key]}
                        onChange={(e) =>
                          setInterviewTypes((prev) => ({
                            ...prev,
                            [key]: e.target.checked,
                          }))
                        }
                      />
                    }
                    label={label}
                  />
                ))}
              </FormGroup>
            </Grid>
          </Grid>

          {/* Interview Description */}
          <Grid container marginTop="10px">
            <Grid item xs={3} marginTop="8px">
              <Typography fontSize="17px">Interview Description</Typography>
            </Grid>
            <Grid item>
              <TextField
                value={interviewDesc}
                onChange={(e) => setInterviewDesc(e.target.value)}
                label="Text"
              />
            </Grid>

            <Box height={143}></Box>
          </Grid>

          {/* Actions */}
          <Grid item>
            <Button
              variant="contained"
              sx={{ backgroundColor: "blue" }}
              className={classes.savechangesButton}
              onClick={handleSave}
            >
              Save Changes
            </Button>

<Button
  variant="contained"
  className={classes.nextButton}
  onClick={handleSubmitForm}
>
  Submit
</Button>

          </Grid>
        </Stack>

        <Divider />
        <br />

        <ButtonGroup3
          onEC={handlebutton}
          onJD={handlebutton1}
          onPD={handlebutton2}
          onSP={handlebutton3}
        />
      </Stack>
    </>
  );
}

import React, { useState } from 'react';
import Button from '@material-ui/core/Button';
import { makeStyles } from '@material-ui/core/styles';
import { Stack } from '@mui/material';


const useStyles = makeStyles(theme => ({
    pageButton: {
      marginTop: theme.spacing(1),
      borderSpacing:'4',
      borderRadius:'10px',
      color:'#FFFFFF'
    },
    page1Button: {
      marginTop: theme.spacing(1),
      borderSpacing:'4',
      borderRadius:'10px',
      color:'blue'
    },
  }));

export default function ButtonGroup1({onEC,onJD,onSP,onPD,T}){

  const handleJD = () =>{onJD(true);}
  const handleEC = () =>{onEC(true);}
  const handlePD = () =>{onPD(true);}
  const handleSP = () =>{onSP(true);}
  
  const classes = useStyles();
    return(
        <Stack spacing={4} direction={'row'} marginLeft={15}>
        <Button variant="contained" onClick={handleJD}  color="primary" className={classes.pageButton}>Job Description</Button> 
        <Button variant="outlined"  onClick={handleEC} color="primary" className={classes.page1Button}>Eligibility Criteria</Button> 
        <Button variant="contained"  onClick={handlePD} color="primary" disabled={T} className={classes.pageButton}>Package Details</Button> 
        <Button variant="contained"  onClick={handleSP} color="primary" disabled={true} className={classes.pageButton}>Selection Process</Button></Stack> 
        );}
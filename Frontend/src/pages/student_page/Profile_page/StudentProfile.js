import React, { useState } from "react";
import Grid from "@mui/system/Unstable_Grid/Grid";
import Box from "@mui/system/Box";
import Stack from "@mui/material/Stack";
import { Typography, Link } from "@mui/material";

import CD from "./CD";
import AD from "./AD";
import Resume from "./Resume";

export default function StudentProfile() {
  // activeTab = "cd" | "ad" | "resume"
  const [activeTab, setActiveTab] = useState("cd");

  const tabStyles = (tab) => ({
    bgcolor: activeTab === tab ? "#F0F4FE" : "white",
    color: activeTab === tab ? "blue" : "black",
    cursor: "pointer",
    padding: "10px 16px",
    fontSize: 20,
    borderBottom: 2,
    borderRadius: 4,
  });

  const renderContent = () => {
    if (activeTab === "cd") return <CD />;
    if (activeTab === "ad") return <AD />;
    return <Resume />;
  };

  return (
    <>
      <Grid
        item
        xs={12}
        md={8}
        sm={12}
        width={{ md: "82.5vw" }}
        justifyContent={"center"}
        alignItems={"center"}
        position={"absolute"}
        left={{ md: "10vw", sm: "4.37vw", xs: "3.75vw" }}
        marginTop={{ md: "-98vh", sm: "2.8vh", xs: "10.8vh" }}
      >
        <Stack direction={"column"} fontFamily={"Poppins"} height={{ md: "80vh" }}>
          <Link underline="hover" color="blue" sx={{ cursor: "pointer" }}>
            Profile
          </Link>

          <Typography
            variant="h4"
            fontWeight={400}
            fontSize={{ xs: 16, sm: 24, md: 32 }}
            color="black"
          >
            Profile
          </Typography>

          {/* Tabs */}
          <Stack direction={"row"} spacing={1}>
            <Box sx={tabStyles("cd")} onClick={() => setActiveTab("cd")}>
              <b>Contact Details</b>
            </Box>

            <Box sx={tabStyles("ad")} onClick={() => setActiveTab("ad")}>
              <b>Academic Details</b>
            </Box>

            <Box sx={tabStyles("resume")} onClick={() => setActiveTab("resume")}>
              <b>Resume</b>
            </Box>
          </Stack>

          {/* Render Selected Section */}
          {renderContent()}
        </Stack>
      </Grid>
    </>
  );
}

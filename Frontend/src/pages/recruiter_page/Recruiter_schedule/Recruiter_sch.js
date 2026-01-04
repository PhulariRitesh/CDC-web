import { Box, Grid, Typography, Paper, Stack, Button } from "@mui/material";

export default function Recruiter_sch() {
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
      <Typography
        variant="h4"
        fontWeight={600}
        sx={{ mb: 1, color: "#1E53D7" }}
      >
        Recruiter Schedule
      </Typography>

      <Typography variant="body1" sx={{ mb: 3, color: "#555" }}>
        View and manage your interview, test, and presentation schedules.
      </Typography>

      {/* Main Content Box */}
      <Paper elevation={3} sx={{ p: 3, borderRadius: 3 }}>
        <Typography variant="h6" fontWeight={500} sx={{ mb: 2 }}>
          Upcoming Events
        </Typography>

        <Stack spacing={2}>
          {/* Placeholder Event */}
          <Paper
            elevation={2}
            sx={{
              p: 2,
              borderRadius: 2,
              display: "flex",
              flexDirection: "column",
              gap: 1,
            }}
          >
            <Typography variant="subtitle1" fontWeight={600}>
              No scheduled events
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Once you create or receive a schedule, it will appear here.
            </Typography>
          </Paper>

          {/* Button to Add Schedule */}
          <Button
            variant="contained"
            sx={{
              alignSelf: "flex-start",
              textTransform: "none",
              backgroundColor: "#1E53D7",
              ":hover": { backgroundColor: "#163fa5" },
            }}
          >
            + Create New Schedule
          </Button>
        </Stack>
      </Paper>
      </Grid>
  );
}

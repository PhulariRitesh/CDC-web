import RightLogin from './RightLogin';
import LeftLogin from './LeftLogin';
import Grid from '@mui/material/Grid';

const Login = () => {
  return (
    <Grid container>
      <LeftLogin />
      <RightLogin />
    </Grid>
  );
};

export default Login;

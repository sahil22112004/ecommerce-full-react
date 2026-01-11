import { useForm, Controller } from 'react-hook-form'; 
import { zodResolver } from '@hookform/resolvers/zod';
import { Box, TextField, Button, Typography, Paper,MenuItem } from '@mui/material';
import * as z from 'zod';
import {  Link as RouterLink } from "react-router";
import Link from '@mui/material/Link'; 
import {handleRegister,handleCurrentUser} from "../../redux/slices/authSlice.js"
import { useSnackbar } from 'notistack';
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from "react-router";




function Signup() {
  let navigate = useNavigate();
  const {enqueueSnackbar} = useSnackbar()
  let users = useSelector((state) => state.auth.users)
//   console.log(users);
  const dispatch = useDispatch()
  const singupschema = z.object({
    username: z
      .string()
      .min(1, 'User Name is required'),
    email:z
    .string()
    .min(1, { message: "This field has to be filled." })
    .email("This is not a valid email."),
    role:z
    .string()
    .min(1, { message: "This field has to be filled." }),
    password: z
      .string()
      .min(1, 'Password is required')
      .min(6, 'Password must be at least 6 characters'),
  });

  const {
    control, 
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(singupschema),
    defaultValues: {
      username: '',
      email:'',
      password: '',
      role:''

    },
  });

  const onSubmit = (user) => {
        console.log("real user",user)
        const existing = users.find((i)=>i.userName==user.username || i.email == user.email)
        console.log("existing",existing)
        if(existing){
          enqueueSnackbar('Account with same Email or user Name already exists', {autoHideDuration: 3000})
        }else{
        const userInformation = {
            id:Date.now(),
            userName:user.username,
            email: user.email,
            role: user.role,
            password: user.password,
            isBlocked: false,
            houseNo:null,
            orderhistory:[],
        }
        dispatch(handleRegister(userInformation))
        dispatch(handleCurrentUser(userInformation))
        navigate("/")
        }
    
  }
  return (
    <>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
        }}
      >
        <Paper elevation={3} sx={{ p: 4, width: '100%', maxWidth: 400 }}>
          <Typography variant="h5" gutterBottom textAlign="center">
            SignUp
          </Typography>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Controller
              name="username"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field} 
                  label="User Name "
                  variant="filled"
                  fullWidth
                  error={!!errors.username}
                  helperText={errors.username?.message}
                  sx={{ mb: 2 }}
                />
              )}
            />
            <Controller
              name="email"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field} 
                  label="Email"
                  variant="filled"
                  fullWidth
                  error={!!errors.email}
                  helperText={errors.email?.message}
                  sx={{ mb: 2 }}
                />
              )}
            />

            <Controller
              name="password"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field} 
                  label="Password"
                  type="password"
                  variant="filled"
                  fullWidth
                  error={!!errors.password}
                  helperText={errors.password?.message}
                  sx={{ mb: 2 }} 
                />
              )}
            />

            <Controller
              name="role"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field} 
                  select
                  label="Role"
                  variant="filled"
                  fullWidth
                  error={!!errors.role}
                  helperText={errors.role?.message}
                  sx={{ mb: 2 }} 
                >
                <MenuItem value="seller">Seller</MenuItem>
                <MenuItem value="customer">Customer</MenuItem>
                </TextField>
              )}
            />

            <Button
              type="submit"
              variant="contained"
              size="large"
              fullWidth
              sx={{ mt: 2 }}
            >
              signup
            </Button>
          </form>
          <Typography variant="h4" component="h2"  fontSize="15px" sx={{ fontStyle: 'italic' ,m:4 }} >
            Already have accout<Link component={RouterLink} to="/" underline="hover" sx={{ marginLeft: '5px' }} >login</Link>
          </Typography>
        </Paper>
      </Box>
    </>
  );
}

export default Signup;

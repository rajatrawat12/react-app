import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSendOtpMutation, useVerifyOtpMutation } from '../services/authService';
import { Box, TextField, Button, Typography, Paper } from '@mui/material';

function Login() {
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const [sendOtp, { isLoading: sending }] = useSendOtpMutation();
  const [verifyOtp, { isLoading: verifying }] = useVerifyOtpMutation();

  const isMobileValid = (num) => /^\d{10}$/.test(num);

  const handleSendOtp = async () => {
    if (!isMobileValid(mobile)) {
      setMessage('Please enter a valid 10-digit mobile number');
      return;
    }
    try {
      const res = await sendOtp(mobile).unwrap();
      const receivedOtp = res?.data?.[0]?.otp || '';
      setOtp(receivedOtp);

      setOtpSent(true);
      setMessage(res?.message || 'OTP sent successfully');
    } catch (err) {
      console.error(err);
      setMessage('Failed to send OTP');
    }
  };

  const handleVerifyOtp = async () => {
  if (!otp) {
    setMessage('Please enter the OTP');
    return;
  }
  try {
    const res = await verifyOtp({ mobile, otp }).unwrap();

    const token = res?.data?.[0]?.accessToken;
    if (token) {
      localStorage.setItem("authToken", token); // save token
    }

    navigate('/dashboard');
  } catch (err) {
    console.error(err);
    setMessage('Invalid OTP');
  }
};

  return (
    <Box
      sx={{
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
      }}
    >
      <Paper
        elevation={3}
        sx={{
          padding: 4,
          width: 350,
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
        }}
      >
        <Typography variant="h5" fontWeight="bold" textAlign="center">
          Login
        </Typography>

        <TextField
          label="Mobile Number"
          variant="outlined"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          fullWidth
          inputProps={{ maxLength: 10 }}
        />

        {!otpSent ? (
          <Button
            variant="contained"
            color="primary"
            onClick={handleSendOtp}
            disabled={!isMobileValid(mobile) || sending}
          >
            {sending ? 'Sending...' : 'Send OTP'}
          </Button>
        ) : (
          <>
            <TextField
              label="OTP"
              variant="outlined"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              fullWidth
            />
            <Button
              variant="contained"
              color="success"
              onClick={handleVerifyOtp}
              disabled={verifying}
            >
              {verifying ? 'Verifying...' : 'Verify OTP'}
            </Button>
          </>
        )}

        {message && (
          <Typography variant="body2" color="error" textAlign="center">
            {message}
          </Typography>
        )}
      </Paper>
    </Box>
  );
}

export default Login;

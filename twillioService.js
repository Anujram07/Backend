const twilio = require('twilio');

const accountSid = 'ACa094de75fa692292030b715213863021';
const authToken = '87dd9ad8fa3720f051634814b70d7a9e' // your Twilio account SID

const client = new twilio(accountSid, authToken);

const sendOtp = (phoneNumber, otp) => {
  return client.messages.create({
    body: `Your OTP code is ${otp}`,
    to: phoneNumber,  
    from: '+14197923830' 
  });
}

module.exports = sendOtp; 
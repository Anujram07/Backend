const nodemailer = require('nodemailer');

const sendEmail = async (to, subject, text) => {
  const transporter = nodemailer.createTransport({
    service: 'Gmail', 
    auth: {
      user: 'anujramraika12@gmail.com', 
      pass: 'hkob gtye hmeh ksxe', 
    },
  });

  const mailOptions = {
    from: 'rudhg35@gmail.com',
    to,
    subject,
    text,
  };

  await transporter.sendMail(mailOptions);
};

module.exports = { sendEmail };
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "dineshkumarvr2000@gmail.com",
    pass: "ttudyjyuptqmtyub",
  },
});

const sendOtpMail = async (email, otp) => {
  await transporter.sendMail({
    from: `"Aspire Habit" <${process.env.MAIL_USER}>`,
    to: email,
    subject: "Aspire Habit Password Reset OTP",
    html: `
      <div style="font-family:Arial;padding:20px">
        <h2>Password Reset OTP</h2>
        <p>Your OTP is:</p>
        <h1>${otp}</h1>
        <p>This OTP is valid for 10 minutes.</p>
      </div>
    `,
  });
};

module.exports = { sendOtpMail };
// pages/api/sendEmail.js
// import nodemailer from "nodemailer";
// import { google } from "googleapis";

// export default async function handler(req, res) {
//   if (req.method !== "POST") {
//     return res.status(405).json({ message: "Method not allowed" });
//   }

//   const { to, subject, text } = req.body;

//   try {
//     const oAuth2Client = new google.auth.OAuth2(
//       process.env.GMAIL_CLIENT_ID,
//       process.env.GMAIL_CLIENT_SECRET,
//       "https://developers.google.com/oauthplayground" // redirect URI
//     );

//     oAuth2Client.setCredentials({
//       refresh_token: process.env.GMAIL_REFRESH_TOKEN,
//     });

//     const accessToken = await oAuth2Client.getAccessToken();

//     const transporter = nodemailer.createTransport({
//       service: "gmail",
//       auth: {
//         type: "OAuth2",
//         user: process.env.GMAIL_USER, // your Gmail address
//         clientId: process.env.GMAIL_CLIENT_ID,
//         clientSecret: process.env.GMAIL_CLIENT_SECRET,
//         refreshToken: process.env.GMAIL_REFRESH_TOKEN,
//         accessToken: accessToken.token,
//       },
//     });

//     const mailOptions = {
//       from: `Your App <${process.env.GMAIL_USER}>`,
//       to,
//       subject,
//       text,
//     };

//     const result = await transporter.sendMail(mailOptions);
//     return res.status(200).json({ message: "Email sent", result });
//   } catch (error) {
//     console.error(error);
//     return res.status(500).json({ message: "Error sending email", error });
//   }
// }
const nodemailer = require('nodemailer');

// Replace the credentials with yours before testing, and don't upload them to GitHub!
let transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'your_email@gmail.com',
        pass: 'your_app_password' // Use App Password if using Gmail with 2FA
    }
});

let mailOptions = {
    from: 'your_email@gmail.com',
    to: 'your_email@gmail.com',
    subject: 'Hello from Node.js',
    text: 'This is a test email sent from Node.js'
};

transporter.sendMail(mailOptions, function(error, info) {
    if (error) {
        return console.log(error);
    }
    console.log('Email sent: ' + info.response);
});
const nodemailer = require("nodemailer");

const sendEmail = async(options)=>{
    var transporter = nodemailer.createTransport({
        service:"gmail",
        auth:{// we should always hide our email and password cuz if in case we put these in github then our email and password would be visible to other so 
            user:process.env.email_user,
            pass:process.env.email_pass,
        },
    });

    const mailOptions={
        from:"Sumit Rijal <harikrisna587@gmail.com>",
        to:options.email,
        subject:options.subject,
        text:options.message,
    };
    await transporter.sendMail(mailOptions);
};

module.exports = sendEmail;
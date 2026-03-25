const nodemailer = require("nodemailer");
const fs = require('fs')

async function sendMail(subject, text) {
    let transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: "sankarpithani019@gmail.com",
            pass: "vhol ctse qmdz owhi" // App password
        }
    });

    let info = await transporter.sendMail({
        from: '"Price Tracker" <sankarpithani019@gmail.com>',
        to: "pithani.sai019@gmail.com",
        subject,
        html :text
    });

    console.log("Message sent:", info.messageId);
}

module.exports = { sendMail };

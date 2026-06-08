const nodemailer = require("nodemailer");
const sgMail = require("@sendgrid/mail");

module.exports = class Email {
  constructor(user, url) {
    this.to = user.email;
    this.firstName = user.name?.split(" ")[0];
    this.url = url;
    this.from = `Your App <${process.env.EMAIL_FROM}>`;
  }

  // 1) Transporter (DEV = Mailtrap, PROD = SendGrid)
  newTransport() {
    if (process.env.NODE_ENV === "production") {
      sgMail.setApiKey(process.env.SENDGRID_API_KEY);
      return "sendgrid";
    }

    return nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: process.env.EMAIL_PORT,
      secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
      auth: {
        user: process.env.EMAIL_USERNAME,
        pass: process.env.EMAIL_PASSWORD,
      },
    });
  }

  // 2) Send email
  async send(template, subject) {
    const html = this.generateHTML(template);
    const text = this.generateText(template);

    // Email options
    const mailOptions = {
      from: this.from,
      to: this.to,
      subject,
      text,
      html,
    };

    const transport = this.newTransport();

    if (transport === "sendgrid") {
      await sgMail.send(mailOptions);
    } else {
      await transport.sendMail(mailOptions);
    }
  }

  // 3) RESPONSIVE HTML TEMPLATE
  generateHTML(template) {
    const content = this.getContent(template);

    return `
          <!DOCTYPE html>
          <html lang="en">
          <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>Email</title>
          <style>
            body { margin:0; padding:0; background:#f4f6f8; font-family: Arial, sans-serif; }
            .container { max-width:600px; margin:0 auto; background:#ffffff; border-radius:10px; overflow:hidden; }
            .header { background:linear-gradient(135deg,#4f46e5,#3b82f6); padding:30px; text-align:center; color:#fff; }
            .header h1 { margin:0; font-size:22px; }
            .content { padding:30px; color:#333; line-height:1.6; }
            .btn { display:inline-block; margin-top:20px; padding:12px 20px; background:#4f46e5; color:#fff; text-decoration:none; border-radius:6px; font-weight:bold; }
            .footer { text-align:center; padding:20px; font-size:12px; color:#888; }

            /* Responsive */
            @media (max-width:600px) {
              .content { padding:20px; }
              .header { padding:20px; }
            }
          </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>Your App</h1>
              </div>

              <div class="content">
                <p>Hi ${this.firstName},</p>
                <p>${content}</p>

                <a href="${this.url}" class="btn">Continue</a>

                <p style="margin-top:30px; font-size:13px; color:#666;">
                  If you didn’t request this, you can safely ignore this email.
                </p>
              </div>

              <div class="footer">
                © ${new Date().getFullYear()} Your App. All rights reserved.
              </div>
            </div>
          </body>
          </html>
              `;
  }

  // 4) Plain text fallback
  generateText(template) {
    return `${this.getContent(template)}\n${this.url}`;
  }

  // 5) Template content
  getContent(template) {
    const templates = {
      welcome: "Welcome to our platform! We're excited to have you onboard.",
      passwordReset:
        "Forgot your password? Click the button below to reset it securely.",
      orderSuccess:
        "Your order has been placed successfully. You can view details below.",
    };

    return templates[template] || "Hello from our app!";
  }

  // 6) Clean API methods
  async sendWelcome() {
    await this.send("welcome", "Welcome to Our News-Portal 🎉");
  }

  async sendPasswordReset() {
    await this.send("passwordReset", "Reset Your Password");
  }

  async sendOrderSuccess() {
    await this.send("orderSuccess", "Order Confirmation");
  }
};

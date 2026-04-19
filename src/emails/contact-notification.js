export default function ContactNotification({ name, email, message }) {
  return `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
        <title>New Contact Message</title>
        <style>
          body {
            margin: 0;
            padding: 0;
            background-color: #0f0f14;
            color: #e0e0ff;
            font-family: 'Inter', sans-serif;
            line-height: 1.6;
          }
          .container {
            max-width: 600px;
            margin: 40px auto;
            padding: 30px;
            background-color: #1a1a23;
            border-radius: 16px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
            border: 1px solid #2d2d40;
          }
          .header {
            text-align: center;
            margin-bottom: 30px;
            color: #00c2ff;
            font-size: 2rem;
            font-weight: bold;
            background: linear-gradient(90deg, #9d4edd, #00c2ff);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }
          .content {
            font-size: 1rem;
            color: #e0e0ff;
            margin-bottom: 20px;
          }
          .label {
            display: block;
            margin-top: 16px;
            font-weight: 600;
            color: #9d4edd;
          }
          .value {
            background-color: #252535;
            padding: 12px;
            border-radius: 8px;
            margin-top: 6px;
            white-space: pre-wrap;
            border-left: 4px solid #00c2ff;
          }
          .footer {
            margin-top: 30px;
            text-align: center;
            font-size: 0.875rem;
            color: #9a9abf;
          }
          @media (max-width: 600px) {
            .container {
              padding: 20px;
            }
            .header {
              font-size: 1.75rem;
            }
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">Designfolio</div>
          <p class="content"><strong>${name}</strong> sent you a new message via your portfolio contact form:</p>
          <div class="label">From</div>
          <div class="value">${email}</div>
          <div class="label">Message</div>
          <div class="value">${message}</div>
          <div class="footer">
            &copy; ${new Date().getFullYear()} Designfolio. All rights reserved.<br/>
            <a href="#" style="color: #9a9abf; text-decoration: underline;">Unsubscribe</a>
          </div>
        </div>
      </body>
    </html>
  `;
}
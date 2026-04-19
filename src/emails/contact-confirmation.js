export default function ContactConfirmation({ name }) {
  return `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
        <title>Message Received</title>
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
          }
          .highlight {
            color: #9d4edd;
            font-weight: 600;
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
          <p class="content">Hi <span class="highlight">${name}</span>,</p>
          <p class="content">Thank you for reaching out! I've received your message and will get back to you as soon as possible.</p>
          <p class="content">In the meantime, feel free to explore more of my work in the <a href="https://designfolio.com/gallery" style="color: #00c2ff; text-decoration: underline;">Project Gallery</a>.</p>
          <div class="footer">
            &copy; ${new Date().getFullYear()} Designfolio. All rights reserved.<br/>
            <a href="#" style="color: #9a9abf; text-decoration: underline;">Unsubscribe</a>
          </div>
        </div>
      </body>
    </html>
  `;
}
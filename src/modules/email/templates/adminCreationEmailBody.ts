const adminCreationEmailBody = (
  name: string,
  email: string,
  password: string,
) => `
  <!DOCTYPE html>
  <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Welcome to Sarathi Admin Panel</title>
      <style>
        body { background-color: #FFFDD0; margin: 0; padding: 0; font-family: 'Segoe UI', sans-serif; color: #1A1A1A; }
        .container { max-width: 600px; margin: 20px auto; background-color: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #FF9933; box-shadow: 0 4px 15px rgba(0,0,0,0.05); }
        .header { background-color: #FF9933; padding: 30px; text-align: center; color: #ffffff; }
        .header h1 { margin: 0; font-size: 24px; text-transform: uppercase; letter-spacing: 1px; }
        .content { padding: 40px 30px; line-height: 1.6; }
        .greeting { font-size: 20px; font-weight: bold; color: #FF9933; margin-bottom: 15px; text-align: center; }
        .credentials-box { background-color: #f9f9f9; border-left: 4px solid #FF9933; padding: 20px; margin: 25px 0; border-radius: 8px; }
        .credential-item { margin: 10px 0; font-size: 16px; }
        .label { font-weight: bold; color: #555; width: 80px; display: inline-block; }
        .value { color: #1A1A1A; font-family: monospace; font-size: 17px; background: #eee; padding: 2px 6px; border-radius: 4px; }
        .login-button { display: block; width: 200px; margin: 30px auto; padding: 15px; background-color: #FF9933; color: #ffffff; text-decoration: none; text-align: center; border-radius: 8px; font-weight: bold; }
        .footer { background-color: #f4f4f4; padding: 20px; text-align: center; font-size: 12px; color: #777; }
        .warning { font-size: 13px; color: #d9534f; font-weight: bold; margin-top: 20px; text-align: center; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>অ্যাডমিন প্যানেল এক্সেস</h1>
        </div>
        <div class="content">
          <p class="greeting">নমস্কার, ${name}!</p>
          <p>আপনাকে <b>সারথি (Sarathi)</b> টিমে অ্যাডমিন হিসেবে স্বাগতম জানানো হচ্ছে। সুপার-অ্যাডমিন আপনার জন্য একটি অ্যাকাউন্ট তৈরি করেছেন। আপনার লগইন ডিটেইলস নিচে দেওয়া হলো:</p>
          
          <div class="credentials-box">
            <div class="credential-item">
              <span class="label">ইমেল:</span> <span class="value">${email}</span>
            </div>
            <div class="credential-item">
              <span class="label">পাসওয়ার্ড:</span> <span class="value">${password}</span>
            </div>
          </div>

          <a href="https://admin.sarathiapp.com/login" class="login-button">ড্যাশবোর্ডে লগইন করুন</a>
          
          <p class="warning">নিরাপত্তার স্বার্থে, প্রথমবার লগইন করার পর অবশ্যই আপনার পাসওয়ার্ডটি পরিবর্তন করে নিন।</p>
          
          <p style="text-align: center; margin-top: 30px; font-style: italic; color: #FF9933;">"সেবার মাধ্যমে আধ্যাত্মিক অগ্রযাত্রা"</p>
        </div>
        <div class="footer">
          <p>&copy; ${new Date().getFullYear()} Sarathi App | Managed by Ahamic Solutions</p>
          <p>Dhaka, Bangladesh</p>
        </div>
      </div>
    </body>
  </html>
`;

export default adminCreationEmailBody;

/**
 * @description সারথি অ্যাপের পাসওয়ার্ড রিসেট ওটিপি ইমেল টেমপ্লেট
 * @param name ইউজারের নাম
 * @param resetCode ৬ ডিজিটের রিসেট কোড
 * @returns HTML String
 */
const resetPasswordEmailBody = (name: string, resetCode: number) => `
  <!DOCTYPE html>
  <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Sarathi Password Reset</title>
      <style>
        body {
            background-color: #FFFDD0; /* Secondary Color: Soft Cream */
            margin: 0;
            padding: 0;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            color: #1A1A1A;
        }
        .container {
            max-width: 600px;
            margin: 20px auto;
            background-color: #ffffff;
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 4px 15px rgba(0,0,0,0.05);
            border: 1px solid #FF9933;
        }
        .header {
            background-color: #FF9933; /* Primary Color: Deep Saffron */
            padding: 30px;
            text-align: center;
        }
        .header h1 {
            color: #ffffff;
            margin: 0;
            font-size: 24px;
            letter-spacing: 1px;
            text-transform: uppercase;
        }
        .content {
            padding: 40px 30px;
            line-height: 1.6;
            text-align: center;
        }
        .greeting {
            font-size: 20px;
            font-weight: bold;
            color: #FF9933;
            margin-bottom: 15px;
        }
        .reset-code-box {
            background-color: #FFFDD0;
            border: 2px dashed #FF9933;
            border-radius: 12px;
            padding: 20px;
            margin: 25px auto;
            width: fit-content;
        }
        .reset-code {
            font-size: 36px;
            font-weight: 800;
            letter-spacing: 8px;
            color: #1A1A1A;
            margin: 0;
        }
        .footer {
            background-color: #f9f9f9;
            padding: 20px;
            text-align: center;
            font-size: 12px;
            color: #777;
        }
        .footer a {
            color: #FF9933;
            text-decoration: none;
            font-weight: bold;
        }
        .warning {
            font-size: 14px;
            color: #666666;
            margin-top: 20px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>পাসওয়ার্ড রিসেট</h1>
        </div>
        <div class="content">
          <p class="greeting">নমস্কার, ${name}!</p>
          <p>আমরা আপনার অ্যাকাউন্ট থেকে পাসওয়ার্ড রিসেট করার একটি অনুরোধ পেয়েছি। আপনার পাসওয়ার্ড পরিবর্তন করতে নিচের কোডটি ব্যবহার করুন:</p>
          
          <div class="reset-code-box">
            <p class="reset-code">${resetCode || 'XXXXXX'}</p>
          </div>
          
          <p>এই কোডটি আগামী <b>১০ মিনিটের</b> জন্য কার্যকর থাকবে।</p>
          
          <p class="warning">যদি আপনি পাসওয়ার্ড রিসেটের অনুরোধ না করে থাকেন, তবে এই ইমেলটি ইগনোর করুন। আপনার অ্যাকাউন্ট সুরক্ষিত আছে।</p>
          
          <p style="margin-top: 30px; font-style: italic; color: #FF9933;">"আপনার দিনটি মঙ্গলময় হোক"</p>
        </div>
        <div class="footer">
          <p>&copy; ${new Date().getFullYear()} Sarathi App. All rights reserved.</p>
          <p>Ahamic Solutions, Dhaka, Bangladesh.</p>
          <p>
            <a href="#">Privacy Policy</a> | <a href="#">Contact Us</a>
          </p>
        </div>
      </div>
    </body>
  </html>
`;

export default resetPasswordEmailBody;

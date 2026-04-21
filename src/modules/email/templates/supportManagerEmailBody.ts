export const supportManagerEmailBody = (
  name: string,
  email: string,
  password: string,
) => `
  <!DOCTYPE html>
  <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { background-color: #FFFDD0; margin: 0; padding: 0; font-family: 'Segoe UI', sans-serif; }
        .container { max-width: 600px; margin: 20px auto; background-color: #ffffff; border-radius: 16px; border: 1px solid #FF9933; overflow: hidden; }
        .header { background-color: #FF9933; padding: 25px; text-align: center; color: #ffffff; }
        .content { padding: 35px; line-height: 1.6; color: #1A1A1A; }
        .role-badge { background-color: #FF9933; color: white; padding: 4px 12px; border-radius: 20px; font-size: 14px; }
        .credentials-box { background-color: #f9f9f9; border: 1px solid #FF9933; padding: 20px; border-radius: 8px; margin: 20px 0; }
        .login-btn { display: block; width: 220px; margin: 30px auto; padding: 14px; background-color: #FF9933; color: white; text-decoration: none; text-align: center; border-radius: 8px; font-weight: bold; }
        .footer { background-color: #f4f4f4; padding: 20px; text-align: center; font-size: 12px; color: #777; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header"><h1>সারথি সাপোর্ট টিম</h1></div>
        <div class="content">
          <p>নমস্কার <b>${name}</b>,</p>
          <p>আপনাকে সারথি অ্যাপের <span class="role-badge">Support Manager</span> হিসেবে নিযুক্ত করা হয়েছে। ইউজারদের সহায়তা এবং ব্লাড ডোনেশন নেটওয়ার্ক ম্যানেজ করতে আপনার ভূমিকা অত্যন্ত গুরুত্বপূর্ণ।</p>
          
          <div class="credentials-box">
            <p style="margin: 0;"><b>লগইন তথ্য:</b></p>
            <p style="margin: 5px 0;">ইমেল: <code>${email}</code></p>
            <p style="margin: 5px 0;">পাসওয়ার্ড: <code>${password}</code></p>
          </div>

          <a href="https://admin.sarathiapp.com/login" class="login-btn">সাপোর্ট ড্যাশবোর্ডে যান</a>
          
          <p style="font-size: 13px; color: #d9534f; text-align: center;">নিরাপত্তার জন্য লগইন করার পর পাসওয়ার্ড পরিবর্তন করে নিন।</p>
        </div>
        <div class="footer">
          <p>&copy; ${new Date().getFullYear()} Sarathi App | Managed by Ahamic Solutions</p>
        </div>
      </div>
    </body>
  </html>
`;

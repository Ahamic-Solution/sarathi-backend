/**
 * @description সারথি অ্যাপের রেজিস্ট্রেশন ওটিপি ইমেল টেমপ্লেট
 * @param name ইউজারের নাম
 * @param activationCode ৬ ডিজিটের ওটিপি কোড
 * @returns HTML String
 */
const registrationSuccessEmailBody = (name: string, activationCode: number) => `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sarathi OTP Verification</title>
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
            border-radius: 16px; overflow: hidden;
            box-shadow: 0 4px 15px rgba(0,0,0,0.05);
            border: 1px solid #FF9933;
        }
        .header { background-color: #FF9933; padding: 30px; text-align: center; }
        .header h1 { color: #ffffff; margin: 0; font-size: 28px; letter-spacing: 2px; text-transform: uppercase; }
        .content { padding: 40px 30px; line-height: 1.6; text-align: center; }
        .greeting { font-size: 20px; font-weight: bold; color: #FF9933; }
        .otp-box { 
            background-color: #FFFDD0; border: 2px dashed #FF9933;
            border-radius: 12px; padding: 20px; margin: 30px auto; width: fit-content;
        }
        .otp-code { font-size: 36px; font-weight: 800; letter-spacing: 8px; color: #1A1A1A; margin: 0; }
        .footer { background-color: #f9f9f9; padding: 20px; text-align: center; font-size: 12px; color: #777; }
        .highlight { color: #FF9933; font-weight: bold; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>সারথি</h1>
            <div style="color: #FFFDD0; font-size: 12px; margin-top: 5px;">আপনার প্রতিদিনের আধ্যাত্মিক ও সামাজিক সঙ্গী</div>
        </div>

        <div class="content">
            <p class="greeting">নমস্কার, ${name}!</p>
            <p>সারথি পরিবারে আপনাকে স্বাগতম। আপনার অ্যাকাউন্টটি ভেরিফাই করতে এবং আধ্যাত্মিক যাত্রা শুরু করতে নিচের ওটিপি (OTP) কোডটি ব্যবহার করুন:</p>
            
            <div class="otp-box">
                <p class="otp-code">${activationCode}</p>
            </div>

            <p>এই কোডটি আগামী <span class="highlight">১০ মিনিটের</span> জন্য কার্যকর থাকবে। নিরাপত্তা রক্ষার্থে কোডটি কারো সাথে শেয়ার করবেন না।</p>
            
            <p style="margin-top: 40px; font-style: italic;">"আপনার যাত্রা মঙ্গলময় হোক"</p>
        </div>

        <div class="footer">
            <p>&copy; 2026 Sarathi App. All rights reserved.</p>
            <p>Ahamic Solutions, Dhaka, Bangladesh.</p>
            <p>যদি আপনি এই রিকোয়েস্টটি না করে থাকেন, তবে দয়া করে এই ইমেলটি ইগনোর করুন।</p>
        </div>
    </div>
</body>
</html>
`;

export default registrationSuccessEmailBody;

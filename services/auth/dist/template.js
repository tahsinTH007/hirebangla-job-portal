// export const forgotPasswordTemplate = (resetLink: string) => {
//   return `
// <!DOCTYPE html>
// <html lang="en">
// <head>
// <meta charset="UTF-8">
// <meta name="viewport" content="width=device-width, initial-scale=1.0">
// <title>Reset Your Password</title>
// <style>
// body {
// margin: 0;
// padding: 0;
// font-family: Arial, sans-serif;
// background-color: #f4f4f4;
// }
// .email-wrapper {
// width: 100%;
// border-collapse: collapse;
// }
// .email-container {
// width: 600px;
// border-collapse: collapse;
// background-color: #ffffff;
// box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
// border-radius: 8px;
// overflow: hidden;
// }
// .header {
// background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
// padding: 40px 30px;
// text-align: center;
// }
// .header h1 {
// margin: 0;
// color: #ffffff;
// font-size: 28px;
// font-weight: 600;
// }
// .content {
// padding: 40px 30px;
// }
// .text {
// margin: 0 0 20px;
// color: #333333;
// font-size: 16px;
// line-height: 1.6;
// }
// .text-muted {
// margin: 0 0 20px;
// color: #666666;
// font-size: 14px;
// line-height: 1.6;
// }
// .button-wrapper {
// margin: 30px 0;
// text-align: center;
// }
// .button {
// display: inline-block;
// padding: 14px 40px;
// background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
// color: #ffffff;
// text-decoration: none;
// border-radius: 6px;
// font-weight: 600;
// font-size: 16px;
// box-shadow: 0 4px 6px rgba(102, 126, 234, 0.4);
// }
// .link-box {
// margin: 0 0 20px;
// padding: 15px;
// background-color: #f8f9fa;
// border-left: 4px solid #667eea;
// color: #667eea;
// font-size: 14px;
// word-break: break-all;
// border-radius: 4px;
// }
// .warning {
// margin: 20px 0;
// color: #666666;
// font-size: 14px;
// line-height: 1.6;
// }
// .footer {
// background-color: #f8f9fa;
// padding: 30px;
// text-align: center;
// border-top: 1px solid #e9ecef;
// }
// .footer-text {
// margin: 0 0 10px;
// color: #999999;
// font-size: 12px;
// }
// .footer-text:last-child {
// margin: 0;
// }
// </style>
// </head>
// <body>
// <table role="presentation" class="email-wrapper">
// <tr>
// <td align="center" style="padding: 40px 0;">
// <table role="presentation" class="email-container">
// <!-- Header -->
// <tr>
// <td class="header">
// <h1>Reset Your Password</h1>
// </td>
// </tr>
// <!-- Content -->
// <tr>
// <td class="content">
// <p class="text">Hi there,</p>
// <p class="text">
// We received a request to reset your password. Click the
// button below to create a new password:
// </p>
// <!-- Button -->
// <div class="button-wrapper">
// <a href="${resetLink}" class="button">Reset Password</a>
// </div>
// <p class="text-muted">
// Or copy and paste this link into your browser:
// </p>
// <p class="link-box">${resetLink}</p>
// <p class="warning">
// <strong>⏰ This link will expire in 15 minutes</strong>
// for security reasons.
// </p>
// <p class="text-muted">
// If you didn't request a password reset, please ignore this
// email or contact support if you have concerns.
// </p>
// </td>
// </tr>
// <!-- Footer -->
// <tr>
// <td class="footer">
// <p class="footer-text">
// © 2025 Job Portal. All rights reserved.
// </p>
// <p class="footer-text">
// This is an automated message, please do not reply.
// </p>
// </td>
// </tr>
// </table>
// </td>
// </tr>
// </table>
// </body>
// </html>
// `;
// };
export const forgotPasswordTemplate = (resetLink) => {
    return `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<title>Reset Password</title>
</head>

<body style="margin:0; padding:0; background:#f4f4f4; font-family:Arial, sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" role="presentation">
  <tr>
    <td align="center" style="padding:40px 0;">

      <table width="600" cellpadding="0" cellspacing="0" role="presentation" style="background:#ffffff; border-radius:8px; overflow:hidden; box-shadow:0 4px 6px rgba(0,0,0,0.1);">

        <!-- Header -->
        <tr>
          <td style="background:linear-gradient(135deg,#667eea,#764ba2); padding:40px 30px; text-align:center;">
            <h1 style="margin:0; color:#fff; font-size:28px; font-weight:600;">Reset Your Password</h1>
          </td>
        </tr>

        <!-- Body -->
        <tr>
          <td style="padding:40px 30px; color:#333; font-size:16px; line-height:1.6;">
            <p>Hi there,</p>

            <p>We received a request to reset your password. Click the button below to create a new password:</p>

            <!-- Button -->
            <table role="presentation" cellpadding="0" cellspacing="0" style="margin:30px auto;">
              <tr>
                <td align="center">
                  <a href="${resetLink}" 
                     style="background:linear-gradient(135deg,#667eea,#764ba2); padding:14px 40px; color:#ffffff; text-decoration:none; 
                            border-radius:6px; font-weight:600; font-size:16px; display:inline-block;">
                    Reset Password
                  </a>
                </td>
              </tr>
            </table>

            <!-- Link fallback -->
            <p style="color:#666; font-size:14px; margin-top:20px;">
              Or copy and paste this link into your browser:
            </p>

            <p style="background:#f8f9fa; border-left:4px solid #667eea; padding:15px; color:#667eea; 
                       font-size:14px; word-break:break-all; border-radius:4px;">
              ${resetLink}
            </p>

            <p style="color:#666; font-size:14px;">
              <strong>⏰ This link will expire in 15 minutes.</strong>
            </p>

            <p style="color:#666; font-size:14px;">
              If you did not request a password reset, simply ignore this email.
            </p>
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td style="background:#f8f9fa; padding:30px; text-align:center; border-top:1px solid #e9ecef;">
            <p style="margin:0; color:#999; font-size:12px;">© 2025 Job Portal. All rights reserved.</p>
            <p style="margin:5px 0 0; color:#999; font-size:12px;">This is an automated message. Please do not reply.</p>
          </td>
        </tr>

      </table>

    </td>
  </tr>
</table>
</body>
</html>
  `;
};
//# sourceMappingURL=template.js.map
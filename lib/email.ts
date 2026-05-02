/* eslint-disable @typescript-eslint/no-explicit-any */

interface SendOTPEmailParams {
  to: string
  otp: string
}

export async function sendOTPEmail({ to, otp }: SendOTPEmailParams): Promise<boolean> {
  try {
    // Dynamic import to avoid Turbopack issues
    const nodemailer = await import('nodemailer')
    
    const transporter = nodemailer.default.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GOOGLE_EMAIL,
        pass: process.env.GOOGLE_APP_PASSWORD,
      },
    })
    
    const mailOptions = {
      from: `"Saudi Scrap Trader Admin" <${process.env.GOOGLE_EMAIL}>`,
      to,
      subject: 'Password Reset OTP - Saudi Scrap Trader Admin',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Password Reset OTP</title>
        </head>
        <body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f4f4f4;">
          <table role="presentation" style="width: 100%; border-collapse: collapse;">
            <tr>
              <td align="center" style="padding: 40px 0;">
                <table role="presentation" style="width: 600px; max-width: 100%; border-collapse: collapse; background-color: #ffffff; border-radius: 10px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
                  <!-- Header -->
                  <tr>
                    <td style="background: linear-gradient(135deg, #0a5c36 0%, #0d7a4a 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
                      <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 600;">
                        🔐 Password Reset Request
                      </h1>
                    </td>
                  </tr>
                  
                  <!-- Content -->
                  <tr>
                    <td style="padding: 40px 30px;">
                      <p style="color: #333333; font-size: 16px; line-height: 1.6; margin: 0 0 20px;">
                        Hello Admin,
                      </p>
                      <p style="color: #333333; font-size: 16px; line-height: 1.6; margin: 0 0 30px;">
                        You have requested to reset your password for the Saudi Scrap Trader Admin Panel. Please use the following OTP code to verify your identity:
                      </p>
                      
                      <!-- OTP Box -->
                      <div style="background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%); border: 2px dashed #0a5c36; border-radius: 10px; padding: 25px; text-align: center; margin: 0 0 30px;">
                        <p style="color: #666666; font-size: 14px; margin: 0 0 10px; text-transform: uppercase; letter-spacing: 1px;">
                          Your OTP Code
                        </p>
                        <p style="color: #0a5c36; font-size: 36px; font-weight: 700; letter-spacing: 8px; margin: 0; font-family: 'Courier New', monospace;">
                          ${otp}
                        </p>
                      </div>
                      
                      <!-- Warning -->
                      <div style="background-color: #fff3cd; border-left: 4px solid #ffc107; padding: 15px; border-radius: 0 5px 5px 0; margin: 0 0 30px;">
                        <p style="color: #856404; font-size: 14px; margin: 0;">
                          ⚠️ <strong>Important:</strong> This OTP will expire in <strong>10 minutes</strong>. Do not share this code with anyone.
                        </p>
                      </div>
                      
                      <p style="color: #666666; font-size: 14px; line-height: 1.6; margin: 0;">
                        If you did not request this password reset, please ignore this email or contact support immediately.
                      </p>
                    </td>
                  </tr>
                  
                  <!-- Footer -->
                  <tr>
                    <td style="background-color: #f8f9fa; padding: 20px 30px; text-align: center; border-radius: 0 0 10px 10px; border-top: 1px solid #e9ecef;">
                      <p style="color: #999999; font-size: 12px; margin: 0;">
                        © ${new Date().getFullYear()} Saudi Scrap Trader. All rights reserved.
                      </p>
                      <p style="color: #999999; font-size: 12px; margin: 10px 0 0;">
                        This is an automated message. Please do not reply to this email.
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
        </html>
      `,
      text: `
        Password Reset OTP - Saudi Scrap Trader Admin
        
        Hello Admin,
        
        You have requested to reset your password for the Saudi Scrap Trader Admin Panel.
        
        Your OTP Code: ${otp}
        
        This OTP will expire in 10 minutes. Do not share this code with anyone.
        
        If you did not request this password reset, please ignore this email.
        
        © ${new Date().getFullYear()} Saudi Scrap Trader. All rights reserved.
      `,
    }

    await transporter.sendMail(mailOptions)
    return true
  } catch (error) {
    console.error('Error sending OTP email:', error)
    return false
  }
}

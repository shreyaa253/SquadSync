import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import random
import string
from django.conf import settings
import logging

logger = logging.getLogger(__name__)

class EmailService:
    """Service to send OTP via Email using Gmail SMTP"""
    
    # Gmail SMTP settings
    SMTP_SERVER = "smtp.gmail.com"
    SMTP_PORT = 587  # TLS port
    SENDER_EMAIL = "amannsingh264@gmail.com"
    SENDER_PASSWORD = "ckwi jgvb xjce kzdf"  # App password
    
    @staticmethod
    def generate_otp():
        """Generate a 6-digit OTP"""
        return ''.join(random.choices(string.digits, k=6))
    
    @staticmethod
    def validate_email(email):
        """
        Basic email validation
        """
        import re
        email_regex = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
        return re.match(email_regex, email) is not None
    
    @staticmethod
    def send_otp(email, otp):
        """
        Send OTP to email address via Gmail SMTP
        
        Args:
            email (str): Email address
            otp (str): 6-digit OTP to send
            
        Returns:
            dict: Response with status and message
        """
        try:
            # Validate email
            if not EmailService.validate_email(email):
                return {
                    'status': 'error',
                    'message': 'Invalid email address format',
                    'data': None
                }
            
            logger.info(f"Sending OTP {otp} to {email}")
            
            # Create message
            msg = MIMEMultipart()
            msg['From'] = EmailService.SENDER_EMAIL
            msg['To'] = email
            msg['Subject'] = "SquadSync Email Verification Code"
            
            # Email body
            body = f"""
            <html>
            <body>
                <h2>SquadSync Email Verification</h2>
                <p>Your verification code is:</p>
                <h1 style="color: #007bff; font-size: 32px; letter-spacing: 5px;">{otp}</h1>
                <p>This code will expire in 10 minutes.</p>
                <p><strong>Do not share this code with anyone.</strong></p>
                <p>If you didn't request this code, please ignore this email.</p>
                <br>
                <p>Best regards,<br>SquadSync Team</p>
            </body>
            </html>
            """
            
            msg.attach(MIMEText(body, 'html'))
            
            # Create SMTP session
            server = smtplib.SMTP(EmailService.SMTP_SERVER, EmailService.SMTP_PORT)
            server.starttls()  # Enable TLS
            
            # Login
            server.login(EmailService.SENDER_EMAIL, EmailService.SENDER_PASSWORD)
            
            # Send email
            text = msg.as_string()
            server.sendmail(EmailService.SENDER_EMAIL, email, text)
            server.quit()
            
            logger.info(f"OTP email sent successfully to {email}")
            return {
                'status': 'success',
                'message': 'OTP sent successfully to your email',
                'email': email,
                'data': {'message': 'Email sent via Gmail SMTP'}
            }
                
        except smtplib.SMTPAuthenticationError:
            logger.error(f"Gmail authentication failed for {email}")
            return {
                'status': 'error',
                'message': 'Email service authentication failed. Please check credentials.',
                'data': None
            }
        except smtplib.SMTPConnectError:
            logger.error(f"Failed to connect to Gmail SMTP for {email}")
            return {
                'status': 'error',
                'message': 'Failed to connect to email service. Please try again.',
                'data': None
            }
        except Exception as e:
            logger.error(f"Error sending email to {email}: {str(e)}", exc_info=True)
            return {
                'status': 'error',
                'message': f'Error sending OTP email: {str(e)}',
                'data': None
            }



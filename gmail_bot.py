import smtplib
import ssl
from email.message import EmailMessage

# Hard-coded credentials (replace these with your Gmail & App Password)
GMAIL_ADDRESS = "petalemedia@gmail.com"
APP_PASSWORD = "srnxsjbjmyhbwube"

def send_email(sender, app_password, recipient, subject, body):
    msg = EmailMessage()
    msg["From"] = sender
    msg["To"] = recipient
    msg["Subject"] = subject
    msg.set_content(body)

    context = ssl.create_default_context()
    with smtplib.SMTP_SSL("smtp.gmail.com", 465, context=context) as server:
        server.login(sender, app_password)
        server.send_message(msg)

if __name__ == "__main__":
    recipient = input("Recipient email: ")
    subject = input("Subject: ")
    body = input("Body: ")

    send_email(GMAIL_ADDRESS, APP_PASSWORD, recipient, subject, body)
    print("Email sent!")
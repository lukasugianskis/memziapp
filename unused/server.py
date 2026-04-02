from flask import Flask, request, jsonify
from flask_cors import CORS
import smtplib
import ssl
from email.message import EmailMessage

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}})

GMAIL_ADDRESS = "petalemedia@gmail.com"
APP_PASSWORD = "srnxsjbjmyhbwube"

def send_email(recipient, code):
    msg = EmailMessage()
    msg["From"] = GMAIL_ADDRESS
    msg["To"] = recipient
    msg["Subject"] = "Your Verification Code"
    msg.set_content(f"Your code is: {code}")

    context = ssl.create_default_context()
    with smtplib.SMTP_SSL("smtp.gmail.com", 465, context=context) as server:
        server.login(GMAIL_ADDRESS, APP_PASSWORD)
        server.send_message(msg)

@app.route("/send-code", methods=["POST"])
def send_code():
    data = request.json
    email = data["email"]
    code = data["code"]

    send_email(email, code)
    return jsonify({"status": "sent"})

if __name__ == "__main__":
    app.run(port=5000)
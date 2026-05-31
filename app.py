from flask import Flask, render_template, request, jsonify
from chatbot.model import get_response
import sqlite3

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/chat", methods=["POST"])
def chat():

    user_message = request.json["message"]

    ai_reply = get_response(user_message)

    conn = sqlite3.connect("database.db")
    cursor = conn.cursor()

    cursor.execute(
        """
        INSERT INTO chats (user_message, bot_reply)
        VALUES (?, ?)
        """,
        (user_message, ai_reply)
    )

    conn.commit()
    conn.close()

    return jsonify({
        "response": ai_reply
    })

if __name__ == "__main__":
    app.run(debug=True)
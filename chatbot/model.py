import os
from dotenv import load_dotenv
from groq import Groq

load_dotenv("chatbot.env")

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)

def get_response(user_input):
    try:
        chat_completion = client.chat.completions.create(
            messages=[
                {
                    "role": "system",
                    "content": "You are a helpful AI assistant."
                },
                {
                    "role": "user",
                    "content": user_input
                }
            ],
            model="llama-3.3-70b-versatile"
        )

        return chat_completion.choices[0].message.content

    except Exception as e:
        return f"Error: {str(e)}"
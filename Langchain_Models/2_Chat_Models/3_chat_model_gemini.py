from langchain_google_genai import ChatGoogleGenerativeAI
from dotenv import load_dotenv
import time

load_dotenv()

model = ChatGoogleGenerativeAI(
    model="gemini-3.5-flash-lite",
    # temperature=0,
    # max_output_tokens=50,
    # request_timeout=20
)

result = model.invoke("What is the capital of India?")

print(result.text)
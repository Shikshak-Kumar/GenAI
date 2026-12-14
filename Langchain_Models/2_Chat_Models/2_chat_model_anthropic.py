from langchain_anthropic import ChatAnthropic
from dotenv import load_dotenv

load_dotenv()

model = ChatAnthropic(model="claude-3-5-sonnet", temperature=0.7, max_tokens=150); # not free

result = model.invoke("What is the capital of India?")

print(result)

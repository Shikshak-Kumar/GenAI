from langchain_openai import OpenAI
from dotenv import load_dotenv

load_dotenv()  

llm = OpenAI(model_name="gpt-3.5-turbo"); # (model_name="gpt-3.5-turbo", temperature=0.7, max_tokens=150)

result = llm.invoke("What is the capital of India?") 

print(result)

# this code is for the LLM models but in todays world mostly chat model are used.
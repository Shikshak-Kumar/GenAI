from langchain_huggingface import ChatHuggingFace, HuggingFacePipeline


llm = HuggingFaceEndpoint(
    repo_id="meta-llama/Llama-3.1-8B-Instruct",
    task="text-generation",
    pipeline_kwargs= dict(
        max_new_tokens=100,
        temperature=0.7,
    )
)

model = ChatHuggingFace(llm=llm)

result = model.invoke("What is the capital of India?")

print(result.content)
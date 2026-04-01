from langchain_community.llms import Ollama

# Load local model (make sure you've pulled it in ollama)
llm = Ollama(model="llama3")

print("Chatbot ready (type 'exit' to quit)\n")

while True:
    user_input = input("You: ")
    
    if user_input.lower() == "exit":
        break
    
    response = llm.invoke(user_input)
    print("Bot:", response)
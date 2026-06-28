import os
from pyexpat import model
import gradio as gr
from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.vectorstores import FAISS
from langchain_ollama import OllamaEmbeddings, OllamaLLM
from langchain_classic.chains import RetrievalQA
from dotenv import load_dotenv

#load api key
load_dotenv()
print("open api key loaded",bool(os.getenv("OPENAI_API_KEY")))
#load documents
loader =  PyPDFLoader("Historical Figures Chatbot.pdf")
documents = loader.load()
print(f"documents loaded")
#create chunks
text_splitter = RecursiveCharacterTextSplitter(chunk_size=150,chunk_overlap=20)
chunks = text_splitter.split_documents(documents)
print(f"chunks laoded")
#create embeddings
openAIEmbeddings = OllamaEmbeddings(model="granite-embedding:latest")
vector_store = FAISS.from_documents(chunks,openAIEmbeddings)
print(f"embeddings done")
# set retriever
retriever = vector_store.as_retriever(search_kwargs={"k":3})
print(f"retriever setup")
#setting up llama
chatllm = OllamaLLM(model="llama3:8b-instruct-q4_0")

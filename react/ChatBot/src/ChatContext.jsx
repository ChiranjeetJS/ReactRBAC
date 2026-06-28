import { createContext,useState } from "react";

const data = [
  {
    'sender':'user',
    'message': 'What is the capital of India?'
  },
  {
    'sender':'robot',
    'message': 'New Delhi is the capital of India'
  },
  {
    'sender':'user',
    'message': 'What is the currency of India?'
  },
  {
    'sender':'robot',
    'message': 'INR is the capital of India'
  },
  {
    'sender':'user',
    'message': 'What is the largest state of India?'
  },
  {
    'sender':'robot',
    'message': 'Rajasthan is the largest state of India'
  }
]
export const ChatContext = createContext()
export const ChatContextProvider = ({children}) =>{
    const [chatList,setChatList] = useState(data)

    return(
        <ChatContext.Provider value={{chatList,setChatList}}>
            {children}
        </ChatContext.Provider>
    )
}

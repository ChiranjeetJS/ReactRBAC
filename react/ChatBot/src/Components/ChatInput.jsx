import { useState , useContext} from "react"
import { ChatContext } from "../ChatContext"
function ChatInput(){
  const {chatList,setChatList} = useContext(ChatContext)
  const [message,setMessage] = useState('')  
  const addChat = (chat) => {
    console.log(message)
    setChatList((chatHistory) => [...chatHistory,{sender:'user',message}])
    console.log(chatList)  
}
  return(
        <div className="message-input">
            <input placeholder="What you want to ask?" onChange={(e) => setMessage(e.target.value)}/>
            <button onClick={() => addChat(message)}>Ask</button>
        </div>
    )
}

export default ChatInput
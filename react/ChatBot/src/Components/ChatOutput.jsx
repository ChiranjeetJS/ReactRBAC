function ChatOuptout({data}){
    const {sender,message} = data 
    console.log(data)
    if(sender === 'user'){
        return(
            <div className="user-chat">
                <img src="user.png"/>
                <div className="message-display">
                    {message}
                </div>
            </div>
        )
    }
     if(sender === 'robot'){
        return(
            <div className="robot-chat">
                <div className="message-display">
                    {message}
                </div>
                 <img src="robot.png" width="50px"/>

            </div>
        )
    }
}

export default ChatOuptout
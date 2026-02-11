function generateMessage(messageContent,content){
    content.innerHTML = "";
    const message = document.createElement("p");
    message.className = "message";
    message.textContent = messageContent;
    content.appendChild(message);
}

function generateBookElementText(typeOfElement,className,content,textContent){
    const element = document.createElement(typeOfElement);
    element.className = className;
    element.textContent = textContent;
    content.appendChild(element);
}

function generateBookElementImg(typeOfElement,className,content,source){
    const element = document.createElement(typeOfElement);
    element.className = className;
    element.src = source;
    content.appendChild(element);
}

export{generateMessage,generateBookElementText,generateBookElementImg}
// Use PascalCase for React components, otherwise known as JSX
function Message() {
    // JSX: JavaScript XML
    const name = "Joshua";
    if (name)
        return <h1>Hello {name}</h1>
    else return <h1>Hello World</h1>
}

export default Message;
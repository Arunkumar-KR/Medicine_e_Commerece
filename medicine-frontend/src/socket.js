import { io } from "socket.io-client";



// connect frontend to backend socket server
const socket = io(

  "http://localhost:5000"

);



export default socket;
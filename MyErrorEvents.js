const EventEmitter = require('events');


let eventEmitter = new EventEmitter();


eventEmitter.on('error',(error)=>{
    console.error("Error occured",error);
})

eventEmitter.emit('error',new Error("Something went wrong"))

// ===================== DECLARING AND INITIALIZING EVENT EMITTERS=====================//
const EventEmitter = require('events');
const eventEmitter = new EventEmitter();

// ================ example on how to create one event emitter and event listener===========/
eventEmitter.on('greet',(name1,name2,name3)=>{
    console.log(`=====Hello world, I have started to learn nodejs and I have recieved two names namely ${name1},=== ${name2}, ${name3}`);
})

eventEmitter.emit('greet','basva','chaitanya','karthik');

// ============================This will listen only once no matter how many times you listen====/
eventEmitter.once('notifyOnlyOnce',()=>{
    console.log("===========NOTIFICATION========")
})

// ===========================Code on Removing Listeners========================//
const dummyListener = ()=>{
    console.log("===============This is my Dummy Listener===========")
}
const dummyListener2 = ()=>{
    console.log("===============This is my Dummy Listener 2===========")

}
eventEmitter.on('dummy',dummyListener)
eventEmitter.on('dummy2',dummyListener2)

eventEmitter.emit('dummy');
eventEmitter.emit('dummy');
eventEmitter.emit('dummy');


eventEmitter.removeListener('dummy',dummyListener);
eventEmitter.removeListener('dummy2',dummyListener2);

eventEmitter.emit('dummy2');
eventEmitter.emit('dummy2');

// ============if you want to remove a single listener attached to an event we do removeListener 
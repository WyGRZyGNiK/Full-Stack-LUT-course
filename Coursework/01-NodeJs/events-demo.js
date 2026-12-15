import EventEmitter from 'events';

const myEmitter = new EventEmitter();

myEmitter.on('userRegistered', (username) => {
    console.log(`Welcome email sent to: ${username}`);
});

myEmitter.on('userRegistered', (username) => {
    console.log(`Audit log: New user ${username} added to the system`);
});

console.log('Registering user...');

myEmitter.emit('userRegistered', 'Szymon')
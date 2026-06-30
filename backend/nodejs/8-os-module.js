import os from 'os';
//info abt curr user
const user = os.userInfo();
console.log(user);
console.log(os.uptime());

const currentos={
    totalmem:os.totalmem(),
    release:os.release(),
    type:os.type(),
    freemem:os.freemem(),
    version:os.version(),
}
console.log(currentos);
console.log(currentos.totalmem);    
var ping = require('ping')
var host = []

host.forEach((host)=>{
    ping.sys.probe(host,(isAlive)=>{
        var message = isAlive ? 'host ' + host + ' is alive' : 'host ' + host + ' is dead';
    })
    console.log(message)
})


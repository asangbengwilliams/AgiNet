const nmap = require("node-nmap")
const devicesModel = require("../../models/devicesModel")
const portModel = require("../../models/portsModel")
const scan_resultsModels = require("../../models/scan_resultsModels")

// --------- INITIALIZNG the NmapScan js function

function NmapScan(range){
    const nmapScan = new nmap.NmapScan(range,["--system-dns"]) // the param range allow the logic to scan any ip range and the ["-n"] disable dns resolutions
    const scanStart = Date.now() 
nmapScan.on('complete',async (data)=>{
    const scanTime = Date.now()-scanStart
    for(const device of data){
        try{
            const devId = await  devicesModel.createDevice({
            Mac_address:device.mac || null,
            Ip_address:device.ip || 'unknown' ,
            Hostname:device.hostname || 'unknown',
            Status: device.Status ||'UP',
            First_seen:new Date(),
            Last_seen:new Date()
            });
            console.log('DEVICES ID:',devId);

            if(device.openPorts)
            {
                for( const port of device.openPorts ){
                    console.log('PORT DATA:',JSON.stringify(port))
                  await portModel.createPorts({
                    Dev_id: devId,
                    Port_name: port.port || null,
                    Protocol:port.protocol || null,
                    Last_scaned:new Date(),
                    service:port.service


                  });
                }console.log('dev',
                   { Dev_id:devId,
                Scan_Status:'completed' ,
                Respond_time:scanTime,
                Last_scaned:new Date() ,
                Open_ports:device.openPorts ? device.openPorts.length : 0,
                Scan_type: 'quick'}
                )
                  
            }
           await scan_resultsModels.createScan_results({
                Dev_id:devId,
                Scan_Status:'completed' ,
                Respond_time:scanTime,
                Last_scaned:new Date() ,
                Open_ports:device.openPorts ? device.openPorts.length : 0,
                Scan_type: 'Deep'
            });
            console.log(`scanned and recorded:${device.hostname}`)
        }
        catch(err){
            console.error(`scan failed on:${device.hostname}`, err.message)
        }

    }
})
nmapScan.on('error',(err)=>{
    console.error('scan error',err)
});
nmapScan.startScan();
}

function OsAndPortScan(range){
    const osAndPortScan = new nmap.OsAndPortScan(range,["--system-dns"])
    const scanStart = Date.now() 
    osAndPortScan.on('complete', async(data)=>{
         const scanTime = Date.now()- scanStart
        for( const device of data){
            try{
               
         const devId = await  devicesModel.createDevice({
            Mac_address:device.mac || null,
            Ip_address:device.ip || 'unknown' ,
            Hostname:device.hostname || 'unknown',
            Status: device.Status ||'UP',
            First_seen:new Date(),
            Last_seen:new Date()
            
            });

            console.log('OS:',device.osNmap)

            await devicesModel.updateDeviceOs(devId,device.osNmap||null);

            if(device.openPorts){
                for( const port of device.openPorts ){
                    console.log('PORT DATA:',JSON.stringify(port))
                  await portModel.updatePorts({
                    Dev_id: devId,
                    Port_name: port.port || null,
                    Protocol:port.protocol || null,
                    Last_scaned:new Date(),
                    service:port.service,
                    
                 })
                } 
                console.log('Device num ', device.length)
                };
                await scan_resultsModels.createScan_results({
                Dev_id:devId,
                Scan_Status:'completed' ,
                Respond_time:scanTime,
                Last_scaned:new Date() ,
                Open_ports:device.openPorts ? device.openPorts.length : 0,
                Scan_type: 'Deep',
                

            });
            console.log(`scanned and recorded:${device.hostname}`)
        }
        catch(err){
            console.log(`Scan failed on: ${device.hostname}`, err.message)
        }

        }
    })
    osAndPortScan.on('error',(err)=>{
    console.error('scan error',err)
    });
    osAndPortScan.startScan();
}


    module.exports = {
        NmapScan,
        OsAndPortScan
    }


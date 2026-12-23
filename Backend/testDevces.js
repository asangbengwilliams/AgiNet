const devicesModel = require("./src/models/devicesModel")

async function run() {
    const newId = await devicesModel.createDevice({
        Mac_address:'11',
        Ip_address:'192.168.1.45' ,
        Hostname:'device',
        Status:'online',
        First_seen:'2026-03-12',
        Last_seen:'2026-03-13'
    })



    console.log('Devices updated with ID:', newId)
    const newDevice = await devicesModel.getDeviceById(newId)
    console.log('devices:',newDevice)
    const AllDevices = await devicesModel.getAllDevices()
    console.log('All devices:',AllDevices)

    
}
run()
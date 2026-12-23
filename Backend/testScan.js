const  NmapScan = require('../Backend/src/services/nmap/nmap')
const {compareDeviceScans} = require('../Backend/src/services/nmap/diffEngine')
 NmapScan.NmapScan('10.52.211.216')
 compareDeviceScans(
    'devId'
 )

 
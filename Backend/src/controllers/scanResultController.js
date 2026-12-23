const scan_resultsModels = require("../models/scan_resultsModels")
function getAll(req,res){
    try{
    const scan_results = scan_resultsModels.getAllScan_results()
    res.status(200).json(scan_results)
} catch(err){
      res.status(500).json({error: err.message})
}
 }

async function getOne(req,res){
    try{
    const id = Number(res.params.id)
    const scan_results = await scan_resultsModels.getScan_resultsByDevice()
    if(!scan_results){
        res.status(404).json({error:"no devices has been scanned"})
    }
    res.status(200).json(scan_results)
}catch(err){
    res.status(500).json({error: err.message})
}
}

async function create(req,res){
    try{
    const {Scan_status,Respond_time,Last_scanned,Open_ports,Scan_type} = req.body
    if( !Scan_status|| !Respond_time||!Last_scanned||!Open_ports||!Scan_type){
        return res.status(400).json({error:"Scan_status,Respond_time,Last_scanned,Open_ports,Scan_type are required"})
    }

    const newId =  await scan_resultsModels.createScan_results({Scan_status,Respond_time,Last_scanned,Open_ports,Scan_type})
    const newPorts = await scan_resultsModels.getScan_resultsByDevice(newId)
    res.status(201).json(newPorts)
}catch(err){
    res.status(500).json({error:err.message})
}
}

async function update(req,res){
    try{
    const id =await number(req.params.id)
    const {Scan_status,Respond_time,Last_scanned,Open_ports,Scan_type} = req.body

    if(!Scan_status|| !Respond_time||!Last_scanned||!Open_ports||!Scan_type){
         return res.status(400).json({error: "no values"})
    }

    const updated = await scan_resultsModels.updateScan_results({Scan_status,Respond_time,Last_scanned,Open_ports,Scan_type})
    if(!updated){
        return res.status(404).json({error: "no result to update"})
}
    return res.status(200).json(updated)
}
catch(err){
    res.status(500).json({error: err.message})
}
}
async function remove(req,res){
    try{
    const id = await Number(req.params.id)
    const deleted = await scan_resultsModels.deleteScan_results(id)

    if(!deleted){
        return res.status(404).json({error: "results could not be deleted"})
    }

    res.status(200).json({message:"results deleted succesfully"})
}catch(err){
    res.status(500).json({error:err.message})
}
}
module.exports = {getAll , getOne , create , update ,remove}

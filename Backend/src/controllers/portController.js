const portsModel = require("../models/portsModel")
function getAll(req,res){
    try{
    const Ports = portsModel.getAllPorts()
    res.status(200).json(Ports)
} catch(err){
      res.status(500).json({error: err.message})
}
 }

async function getOne(req,res){
    try{
    const id = Number(res.params.id)
    const Ports = await portsModel.getPortsByDevice()
    if(!Ports){
        res.status(404).json({error:"no open ports"})
    }
    res.status(200).json(Ports)
}catch(err){
    res.status(500).json({error: err.message})
}
}

async function create(req,res){
    try{
    const { Port_name,Protocol,Last_scanned} = req.body
    if( !Port_name|| !Protocol|| !Last_scanned){
        return res.status(400).json({error:"Port_name,Protocol,Last_scanned are required"})
    }

    const newId =  await portsModel.createPorts({ Port_name,Protocol,Last_scanned})
    const newPorts = await portsModel.getPortsByDevice(newId)
    res.status(201).json(newPorts)
}catch(err){
    res.status(500).json({error:err.message})
}
}

async function update(req,res){
    try{
    const id =await number(req.params.id)
    const {Port_name,Protocol,Last_scanned} = req.body

    if(!Port_name|| !Protocol|| !Last_scanned){
         return res.status(400).json({error: "no values"})
    }

    const updated = await portsModel.updatePorts({Port_name,Protocol,Last_scanned})
    if(!updated){
        return res.status(404).json({error: "ports not updated"})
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
    const deleted = await portsModel.deletePorts(id)

    if(!deleted){
        return res.status(404).json({error: "ports could not be deleted"})
    }

    res.status(200).json({message:"ports deleted succesfully"})
}catch(err){
    res.status(500).json({error:err.message})
}
}
module.exports = {getAll , getOne , create , update ,remove}

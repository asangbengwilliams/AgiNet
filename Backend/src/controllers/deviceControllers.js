const devicesModel = require("../models/devicesModel")
function getAll(req,res){
    try{
    const Devices = devicesModel.getAllDevice()
    res.status(200).json(Devices)
} catch(err){
    next(err)
}
 }

async function getOne(req,res){
    try{
    const id = Number(res.params.id)
    const Devices = await devicesModel.getAllDeviceById()
    if(!Devices){
        res.status(404).json({error:"device not found"})
    }
    res.status(200).json(Devices)
}catch(err){
    res.status(500).json({error: err.message})
}
}

async function create(req,res){
    try{
    const { Mac_address,Ip_address,Hostname,Status,First_seen,Last_seen} = req.body
    if( !Mac_address|| !Ip_address|| !Hostname|| !Status|| !First_seen|| !Last_seen){
        return res.status(400).json({error:"DEV_Id, Mac_address,Ip_address,Hostname,Status,First_seen,Last_seen are required"})
    }

    const newId =  await devicesModel.createDevice({ Mac_address,Ip_address,Hostname,Status,First_seen,Last_seen})
    const newDevice = await devicesModel.getDeviceById(newId)
    res.status(201).json(newDevice)
}catch(err){
    res.status(500).json({error:err.message})
}
}

async function update(req,res){
    try{
    const id =await number(req.params.id)
    const { Mac_address,Ip_address,Hostname,Status,First_seen,Last_seen} = req.body

    if( !Mac_address|| !Ip_address|| !Hostname|| !Status|| !First_seen|| !Last_seen){
         return res.status(400).json({error: "no values"})
    }

    const updated = await devicesModel.updateDevice({ Mac_address,Ip_address,Hostname,Status,First_seen,Last_seen})
    if(!updated){
        return res.status(404).json({error: "Device not updated"})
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
    const deleted = await devicesModel.deleteDevice(id)

    if(!deleted){
        return res.status(404).json({error: "device could not be deleted"})
    }

    res.status(200).json({message:"device deleted succesfully"})
}catch(err){
    res.status(500).json({error:err.message})
}
}
module.exports = {getAll , getOne , create , update ,remove}

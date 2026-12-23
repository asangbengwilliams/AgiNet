const pool = require("../config/database")

// ----------------GET all device info or rows ------------------

async function getAllPorts() {
    const [rows] = await pool.query('SELECT *FROM Ports ')
    return rows
    
}

// ------------------ GET all the open_ports of a specific devices ------------------------
async function getPortsByDevice(devId) {
    const [rows] = await pool.query('SELECT *FROM Ports WHERE Dev_id = ?', [devId])
    return rows
}

// ---------------- FUNCTION to insert a new row of data after scanning --------------------

async function createPorts(data){
    const [result] = await pool.execute(`
       INSERT INTO Ports( Dev_id,Port_name,Protocol,Last_scaned,service) 
       VALUES(?,?,?,?,?)`,
    [ data.Dev_id,data.Port_name,data.Protocol,data.Last_scaned ,data.service]
    )
    return result.insertId

    // ---------------- function to UPDATE a particular row based on a Particular ID  ----------------------

}
async function updatePorts(devId,data) {
    const [result] = await pool.execute(`
      UPDATE Ports SET  Port_name = ?,Protocol = ?,Last_scaned = ?, service = ?
       WHERE Dev_id = ?
        `, [data.Port_name,data.Protocol,data.Last_scanned,data.service,devId])
   if(result.affectedRows === 0) return null
     return result.affectedRows
   
}

async function deletePorts(devId) {
    const [result] = await pool.execute('DELETE FROM Ports WHERE Dev_id = ?' ,[devId])
    return result.affectedRows > 0  //with mysql we use affectedRows and not changes like in sqlLite
}
module.exports = {
    getAllPorts,
    getPortsByDevice,
    createPorts,
    updatePorts,
    deletePorts
}
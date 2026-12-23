const pool = require("../config/database")



// ----------------GET all device info or rows ------------------

async function getAllDevices() {
    const [rows] = await pool.query('SELECT *FROM Device ')
    return rows
    
}

// ------------------ GET all info about a specific devices ------------------------
async function getDeviceById(devId) {
    const [rows] = await pool.query('SELECT *FROM Device WHERE Dev_id = ?', [devId])
    return rows
}

// ---------------- FUNCTION to insert a new row of data after scanning --------------------

async function createDevice(data){
    const [result] = await pool.execute(`
       INSERT INTO Device( Mac_address, Ip_address,Hostname,Status,First_seen,Last_seen) 
       VALUES(?,?,?,?,?,?)`,
    [data.Mac_address,data.Ip_address,data.Hostname,data.Status,data.First_seen,data.Last_seen]
    )
    return result.insertId

    // ---------------- function to UPDATE a particular row based on a Particular ID  ----------------------

}
async function updateDevice(devId,data) {
    const [result] = await pool.execute(`
      UPDATE Device SET  Mac_address = ?, Ip_address = ?,Hostname = ?,Status = ?,First_seen = ?,Last_seen = ?,Os_guess = ? 
       WHERE Dev_id = ?
        `, [data.Mac_address,data.Ip_address,data.Hostname, data.Status,data.First_seen,data.Last_seen, data.Os_guess,devId])
   if(result.affectedRows === 0) return null
     return result.affectedRows
   
}
async function updateDeviceOs(devId,Os_guess) {
    const [result] = await pool.execute(`
        UPDATE Device SET Os_guess = ? WHERE Dev_id = ?`,[Os_guess,devId]) 
        if(result.affectedRows === 0) return null
     return result.affectedRows

}

async function deleteDevice(devId) {
    const [result] = await pool.execute('DELETE FROM Device WHERE Dev_id = ?' ,[devId])
    return result.affectedRows > 0  //with mysql we use affectedRows and not changes like in sqlLite
}
module.exports ={
    getAllDevices,
    getDeviceById,
    createDevice,
    updateDevice,
    updateDeviceOs,
    deleteDevice
}

const pool = require("../config/database")

// ----------------GET all device info or rows ------------------

async function getAllScan_results() {
    const [rows] = await pool.query('SELECT *FROM Scan_results ')
    return rows
    
}

// ------------------ GET all the scan_results about a specific devices ------------------------
async function getScan_resultsByDevice(devId) {
    const [rows] = await pool.query('SELECT *FROM Scan_results WHERE Dev_id = ?', [devId])
    return rows
}

// ---------------- FUNCTION to insert a new row of data after scanning --------------------

async function createScan_results(data){
    const [result] = await pool.execute(`
       INSERT INTO Scan_results ( Dev_id,Scan_Status,Respond_time,Last_scaned,Open_ports,Scan_type) 
       VALUES(?,?,?,?,?,?)`,
    [ data.Dev_id,data.Scan_Status,data.Respond_time,data.Last_scaned,data.Open_ports,data.Scan_type]
    )
    return result.insertId

    // ---------------- function to UPDATE a particular row based on a Particular ID  ----------------------

}
async function updateScan_results(devId,data) {
    const [result] = await pool.execute(`
      UPDATE Scan_results SET  Scan_Status = ?, Respond_time = ?,Last_scaned = ?,Open_ports = ?,Scan_type = ?
       WHERE Dev_id = ?
        `, [data.Scan_Status,data.Respond_time,data.Last_scaned, data.Open_ports,data.Scan_type,devId])
   if(result.affectedRows === 0) return null
     return result.affectedRows
   
}

async function deleteScan_results(devId) {
    const [result] = await pool.execute('DELETE FROM Scan_results WHERE Dev_id = ?' ,[devId])
    return result.affectedRows > 0  //with mysql we use affectedRows and not changes like in sqlLite
}
module.exports = {
    getAllScan_results,
    getScan_resultsByDevice,
    createScan_results,
    updateScan_results,
    deleteScan_results
}

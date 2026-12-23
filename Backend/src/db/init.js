const pool = require("../config/database")

 async function createTables(){
    await pool.execute(`
        
        CREATE TABLE IF NOT EXISTS Device(
            Dev_Id INTEGER AUTO_INCREMENT  PRIMARY KEY ,
            Mac_address VARCHAR(45)  NULL UNIQUE,
            Ip_address INTEGER NOT NULL,
            Hostname VARCHAR(45) NOT NULL,
            Status TEXT NOT NULL,
            First_seen DATE NOT NULL,
            Last_seen DATE NOT NULL,
            createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP)
        `);
            await pool.execute(` CREATE TABLE IF NOT EXISTS Ports(
            id INTEGER AUTO_INCREMENT  PRIMARY KEY ,
            Dev_Id INTEGER NOT NULL,
            Port_name TEXT NOT NULL,
            Protocol TEXT NOT NULL,
            Last_scaned DATE NOT NULL,
            createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY(Dev_Id) REFERENCES Device(Dev_Id))`);
        
           await pool.execute(`CREATE TABLE IF NOT EXISTS Scan_results(
            id INTEGER AUTO_INCREMENT PRIMARY KEY ,
            Dev_Id INTEGER NOT NULL,
            Scan_Status TEXT NOT NULL,
            Respond_time INT  NOT NULL ,
            Last_scaned DATE NOT NULL,
            Open_ports VARCHAR(25) NOT NULL,
            Scan_type TEXT ,
            createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ,
            FOREIGN KEY(Dev_Id) REFERENCES Device(Dev_Id)) 
    `);
          //    
    
    }
    
    

    module.exports = createTables;
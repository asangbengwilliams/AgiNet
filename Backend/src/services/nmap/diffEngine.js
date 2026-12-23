   
    const pool = require('../../config/database'); // pool mysql2 existant (createPool)
    /**
    * Point d'entrée appelé par scanService juste 
    après l'insertion d'un
    * nouveau Scan_results pour un device.
    *
    * data = {
    *   deviceId: number,
    *   currentScanId: number,
    *   currentPorts: [{ port_number, protocol, 
    service }],
    *   isOnline: boolean
    * }
    */
    async function compareDeviceScans(data) {
    const devId = data.devId || null;
    const currentScanId = data.currentScanId || null;
    const currentPorts = data.currentPorts || [];
    const isOnline = data.isOnline;
    if (!deviceId || !currentScanId) {
    throw new Error('compareDeviceScans: deviceId and currentScanId required');
    }
    const previousScan = await 
    getPreviousScan(deviceId, currentScanId);
    //  if there is no first scan, no comparasion
    // just notifies the new device "new device".
    if (!previousScan) {
    await raiseNotification({
    deviceId: devId,
    type: 'new_device',
    severity: 'ok',
    message: 'New device on the network',
    });
    return { isNewDevice: true, changes: [] };
    }
    console.log(raiseNotification)
    const changes = [];
    // --- Statut online/offline --
    const wasOnline = previousScan.status === 'online';
    if (wasOnline && !isOnline) {
    changes.push({ type: 'device_offline', 
    severity: 'warn', message: 'device off service' 
    });
    } else if (!wasOnline && isOnline) {
    changes.push({ type: 'device_restored', 
    severity: 'ok', message: 'device back service' });
    }
    // --- Ports diff  (if only devices respond to scan) --
    if (isOnline) {
    const previousPorts = await 
    getPortsForScan(previousScan.scan_id);
    const portChanges = diffPorts(previousPorts, 
    currentPorts);
    changes.push(...portChanges);
    }
    // --- --
    for (const changes of changes) {
    await raiseNotification({
    deviceId: deviceId,
    type: change.type,
    severity: change.severity,
    message: change.message,
    portNumber: change.portNumber || null,
    });
    }
      return { isNewDevice: false, changes: changes };
    }
  
    /**
    * Compare 2 ports instance and return the new list in case of changes
    * previousPorts / currentPorts = [{ port_number, 
    protocol, service }]
    */
    function diffPorts(previousPorts, currentPorts) {
    const changes = [];
    const key = (p) => 
    `${p.port_number}/${p.protocol}`;
    const previousMap = new Map(previousPorts.map((p) => [key(p), p]));
    const currentMap = new Map(currentPorts.map((p) => [key(p), p]));
    // new opened ports
    for (const [portKey, port] of currentMap) {
    if (!previousMap.has(portKey)) {
    changes.push({
    type: 'port_opened',
    severity: isSensitivePort(port.port_number) 
    ? 'crit' : 'warn',
    message: `Port ${portKey} ouvert 
    (${port.service || 'service inconnu'})`,
    portNumber: port.port_number,
    });
    }
    }
    // Ports fermés / services disparus
    for (const [portKey, port] of previousMap) {
        if (!currentMap.has(portKey)) {
        changes.push({
        type: 'port_closed',
        severity: 'warn',
        message: `Port ${portKey} fermé 
        (${port.service || 'service inconnu'})`,
        portNumber: port.port_number,
    });
    }
    }
return changes;
    }
    /**
    * Ports jugés sensibles 
    →
    sévérité critique 
    plutôt que warning si ouverts
    * de manière inattendue (RDP, SSH exposé, etc.). 
    Liste à affiner selon
    * la politique réseau de l'utilisateur.
    */
    function isSensitivePort(portNumber) {
    const sensitivePorts = [22, 23, 3389, 445, 5900];
    return sensitivePorts.includes(portNumber);
    }
    /**
    * Récupère le scan précédent (le plus récent avant 
    currentScanId) pour un device.
    */
    async function getPreviousScan(deviceId, 
    currentScanId) {
        const [rows] = await pool.query(
        `SELECT scan_id, status, scanned_at
        FROM Scan_results
        WHERE device_id = ? AND scan_id != ?
        ORDER BY scanned_at DESC
        LIMIT 1`,
        [deviceId, currentScanId]
        );
        return rows[0] || null;
    }
    /**
    * Récupère les ports enregistrés pour un scan 
    donné.
    */
    async function getPortsForScan(scanId) {
    const [rows] = await pool.query(
    `SELECT port_number, protocol, service
    FROM Ports
    WHERE scan_id = ?`,
    [scanId]
    );
    return rows;
    }
    /**
    * Insère une notification, sauf si une 
    notification identique et non
    * résolue existe déjà pour ce device (évite le 
    spam à chaque cycle de scan).
    */
    async function raiseNotification(data) {
    const deviceId = data.deviceId || null;
    const type = data.type || null;
    const severity = data.severity || 'info';
    const message = data.message || null;
    const portNumber = data.portNumber || null;
    const [existing] = await pool.query(
    `SELECT notification_id FROM Notifications
    WHERE device_id = ? AND type = ? AND 
    port_number <=> ? AND resolved_at IS NULL
    LIMIT 1`,
    [deviceId, type, portNumber]
    );
    if (existing.length > 0) {
    return; // déjà signalé, on n'insère pas de doublon
    }
    await pool.query(
    `INSERT INTO Notifications (device_id, type, 
    severity, message, port_number, created_at)
    VALUES (?, ?, ?, ?, ?, NOW())`,
    [deviceId, type, severity, message, portNumber]
    );
    // TODO: brancher nodemailer ici pour les sévérités 'crit' et 'warn'
    }
    module.exports = {
    compareDeviceScans,
    diffPorts,
    isSensitivePort,
    }
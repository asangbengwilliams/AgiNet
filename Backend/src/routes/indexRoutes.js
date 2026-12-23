const express = require("express")
const router = express.router()

// -------- importing the different routes with respect to the different tables --------------

const deviceRoutes = require("./deviceRoutes")
const portRoutes = require("./portsRoutes")
const scan_resultRoutes = require("./scan_resultRoutes")

router.use('/', deviceRoutes)
router.use('/',portRoutes)
router.use("/",scan_resultRoutes)

module.exports = router
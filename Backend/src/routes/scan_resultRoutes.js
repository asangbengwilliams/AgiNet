const express = require('express')
const router = express.Router()

// -------------- Importing the device controller --------------

const Scan_resultsController = require("../controllers/scanResultController")

router.get('/',Scan_resultsController.getAll)
router.get("/:id",Scan_resultsController.getOne)
router.put('/:id',Scan_resultsController.update)
router.delete('/:id',Scan_resultsController.remove)

module.exports = router
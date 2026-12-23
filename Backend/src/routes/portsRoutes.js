const express = require('express')
const router = express.Router()

// -------------- Importing the device controller --------------

const portController = require("../controllers/portController")

router.get('/',portController.getAll)
router.get("/:id",portController.getOne)
router.put('/:id',portController.update)
router.delete('/:id',portController.remove)

module.exports = router
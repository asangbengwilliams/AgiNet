const express = require('express')
const router = express.Router()

// -------------- Importing the device controller --------------

const deviceControllers = require("../controllers/deviceControllers")

router.get('/',deviceControllers.getAll)
router.get("/:id",deviceControllers.getOne)
router.put('/:id',deviceControllers.update)
router.delete('/:id',deviceControllers.remove)

module.exports = router
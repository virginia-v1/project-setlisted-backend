const express = require ('express');
const router = express.Router();
const Event = require('../models/Event');


//GET all events

router.get('/', async (req, res, next) => {
    try {
        const events = await Event.find();
        res.status(200).json(events);
  } catch (error) {
    error.status = error.status || 500;
    next(error);
  }
});


//GET specific event by ID

router.get('/:id', async (req, res, next) => {
    try {
        const event = await Event.findById (req.params.id);
        if (!event) {
            const error = new Error ('Event not found');
            error.status = 404;
            throw error;
        }
        res.status(200).json(event);

    } catch (error) {
      error.status = error.status || 500;
      next(error);
    }
});

module.exports = router;
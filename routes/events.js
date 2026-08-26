// Event routes - Read only since events catalog are based on seed.js data rather than user created ( probably be update later if i have time)


import express from 'express';
const router = express.Router();
import Event from '../models/events.js';


//GET all events - /api/events gives you the full event catalog 

router.get('/', async (req, res, next) => {
    try {
        const events = await Event.find();
        res.status(200).json(events);
  } catch (error) {
    error.status = error.status || 500;
    next(error);
  }
});


//GET specific event by ID - /api/events/:id returns a signle event's details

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

export default router;
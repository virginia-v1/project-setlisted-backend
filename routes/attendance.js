//full CRUD here for logged in user's event catalog
// Every route is protected by verifyTOken as attendance is private to each logged in user

import express from 'express';
const router = express.Router();
import verifyToken from '../middleware/auth.js';
import Attendance from '../models/attendance.js';

//POST all attendance records /api/attendance - add an event to the logged-in user's list

router.post ('/', verifyToken, async (req, res, next) => {
    try {
        const {event, status, rating, notes} = req.body;


        //prevents the user from adding the same event twice 
        const existingAttendance = await Attendance.findOne({event, user: req.userId});
        if (existingAttendance) {
            const error = new Error ('Already added to your list');
            error.status = 400;
            throw error;
        }

        const attendance = new Attendance({user: req.userId, event, status, rating, notes});
        await attendance.save();

        res.status(201).json (attendance);
    }   catch (error) {
        error.status = error.status || 500;
        next(error);
    }
});


// GET - all the user's attendances 

router.get ('/', verifyToken, async (req, res, next) => {
    try {
        const attendances = await Attendance.find({user: req.userId}).populate('event');
        res.status (200).json(attendances);
    } catch (error) {
        error.status = error.status || 500;
        next(error);
    }
});


//GET - getting one attendance by ID 

router.get('/:id', verifyToken, async (req, res, next) => {
    try {
        const attendance = await Attendance.findById( req.params.id).populate('event');
        if (!attendance) {
            const error = new Error ('Attendance not found');
            error.status = 404;
            throw error;
        }

        res.status(200).json (attendance);
    }  catch (error) {
        error.status = error.status || 500;
        next (error);
    }
});

//PUT - updating an attendance recird for user

router.put('/:id', verifyToken, async (req, res, next) => {
    try {
        const attendance = await Attendance.findById(req.params.id);
        if(!attendance) {
            const error = new Error ('Attendance not found');
            error.status = 404;
            throw error;
        }
        if (attendance.user.toString () !== req.userId) {
            const error = new Error ('Not authorized');
            error.status = 403;
            throw error;
        }

        Object.assign(attendance, req.body);
        await attendance.save();

        res.status(200).json(attendance);
    } catch(error) {
        error.status = error.status || 500;
        next(error);
    }
    
});

//DELETE - Deleting an attendance record for user

router.delete ('/:id', verifyToken, async (req, res, next) => {
    try {
        const attendance = await Attendance.findById(req.params.id);
        if(!attendance) {
            const error = new Error ('Attendance not found');
            error.status = 404;
            throw error;
        }

         if (attendance.user.toString () !== req.userId) {
            const error = new Error ('Not authorized');
            error.status = 403;
            throw error;
        }

        await attendance.deleteOne();
        res.status (200).json ({message: 'Removed from your list'});

    } catch (error) {
        error.status = error.status || 500;
        next(error);
    }
});

export default router;
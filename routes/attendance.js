//full CRUD here 

const express = require ('express');
const router = express.Router();
const verifyToken = require ('../middleware/auth');
const Attendance = require ('../models/Attendance');

//GET all attendance records
// Attendance Model - the link between the user and events
// stores Object ID + ref to avoid duplicating  the event/user data

import { Schema, model } from "mongoose";

const attendanceSchema = new Schema( {
    user: {
        type: Schema.Types.ObjectId,
        ref : 'User',
        required: true,
    },
    event: {
        type: Schema.Types.ObjectId,
        ref : 'Event',
        required:true,

    },
    status: {
        type: String,
        enum: ['attended', 'wishlist'], //status is restricted to these two options
        required:true,

    },
    rating: {
        type: Number, //should only be for the events 'attended'

    },
    notes: {
        type: String,

    },
});

    export default model ('Attendance', attendanceSchema);


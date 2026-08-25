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
        enum: ['attended', 'wishlist'],
        required:true,

    },
    rating: {
        type: Number,

    },
    notes: {
        type: String,

    },
});

    export default model ('Attendance', attendanceSchema);


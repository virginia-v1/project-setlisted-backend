import { Schema, model } from "mongoose";

const eventSchema = new Schema( {
    artistName: {
        type:String,
        required: true,
    },
    venueName: {
        type: String,
        required:true,

    },
    venueCity: {
        type: String,
        required:true,

    },
    venueCountry: {
        type: String,
        required:true,

    },
    date: {
        type: Date,
        required:true,

    },
    genre: {
        type: String,
        required: true,
    },
    link: {
        type: String,
    },
});

    export default model ('Event', eventSchema);

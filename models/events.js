// Event Model - Shows the catalog of concerts/festivals.
// Read only for users
// Populated via seed.js instead of creating new events (possibly a feature to add in the future)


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
        type: String, //optional link to official event page (likley to be added later)
    },
});

    export default model ('Event', eventSchema);

import 'dotenv/config'
import mongoose from 'mongoose'
import axios from 'axios'
import Event from './models/events.js'

const handTypedEvents = [
  {
    artistName: 'Tomorrowland',
    venueName: 'De Schorre',
    venueCity: 'Boom',
    venueCountry: 'Belgium',
    date: new Date('2026-07-17'),
    genre: 'Electronic',
  },
  {
    artistName: 'Coachella',
    venueName: 'Empire Polo Club',
    venueCity: 'Indio',
    venueCountry: 'USA',
    date: new Date('2026-04-10'),
    genre: 'Pop',
  },
  {
    artistName: 'Glastonbury',
    venueName: 'Worthy Farm',
    venueCity: 'Somerset',
    venueCountry: 'UK',
    date: new Date('2026-06-26'),
    genre: 'Rock',
  },
  {
    artistName: 'Rolling Loud',
    venueName: 'Hard Rock Stadium',
    venueCity: 'Miami',
    venueCountry: 'USA',
    date: new Date('2026-07-25'),
    genre: 'Hip-Hop',
  },
  {
    artistName: 'Reggae Land',
    venueName: 'Milton Keynes National Bowl',
    venueCity: 'Milton Keynes',
    venueCountry: 'UK',
    date: new Date('2026-08-01'),
    genre: 'Reggae',
  },
  {
    artistName: 'Afro Nation Portugal',
    venueName: 'Praia Da Rocha Beach',
    venueCity: 'Portimão',
    venueCountry: 'Portugal',
    date: new Date('2026-07-03'),
    genre: 'Afrobeats',
  },
  {
    artistName: 'Rock en Seine',
    venueName: 'Domaine National de Saint-Cloud',
    venueCity: 'Paris',
    venueCountry: 'France',
    date: new Date('2026-08-26'),
    genre: 'Rock',
  },
  {
    artistName: 'Omah Lay',
    venueName: 'Zénith Paris - La Villette',
    venueCity: 'Paris',
    venueCountry: 'France',
    date: new Date('2026-11-13'),
    genre: 'Afrobeats',
  },
  {
    artistName: 'Asake',
    venueName: 'Accor Arena',
    venueCity: 'Paris',
    venueCountry: 'France',
    date: new Date('2026-10-24'),
    genre: 'Afrobeats',
  },
  {
    artistName: 'Ariana Grande',
    venueName: 'The O2',
    venueCity: 'London',
    venueCountry: 'UK',
    date: new Date('2026-09-01'),
    genre: 'Pop',
  },
  {
    artistName: 'The Neighbourhood',
    venueName: 'The O2',
    venueCity: 'London',
    venueCountry: 'UK',
    date: new Date('2026-05-15'),
    genre: 'Alternative',
  },
  {
    artistName: 'Don Toliver',
    venueName: 'The O2',
    venueCity: 'London',
    venueCountry: 'UK',
    date: new Date('2026-11-23'),
    genre: 'Hip-Hop',
  },
  {
    artistName: 'Burna Boy',
    venueName: 'The National Bowl',
    venueCity: 'Milton Keynes',
    venueCountry: 'UK',
    date: new Date('2026-07-31'),
    genre: 'Afrobeats',
  },
  {
    artistName: 'Oasis',
    venueName: 'Wembley Stadium',
    venueCity: 'London',
    venueCountry: 'UK',
    date: new Date('2026-07-04'),
    genre: 'Rock',
  },
  {
    artistName: 'Ultra Music Festival',
    venueName: 'Bayfront Park',
    venueCity: 'Miami',
    venueCountry: 'USA',
    date: new Date('2026-03-27'),
    genre: 'Electronic',
  },
  {
    artistName: 'Lollapalooza',
    venueName: 'Grant Park',
    venueCity: 'Chicago',
    venueCountry: 'USA',
    date: new Date('2026-08-01'),
    genre: 'Alternative',
  },
  {
    artistName: 'Primavera Sound',
    venueName: 'Parc del Fòrum',
    venueCity: 'Barcelona',
    venueCountry: 'Spain',
    date: new Date('2026-06-04'),
    genre: 'Alternative',
  },
  {
    artistName: 'Sziget Festival',
    venueName: 'Óbudai-sziget',
    venueCity: 'Budapest',
    venueCountry: 'Hungary',
    date: new Date('2026-08-12'),
    genre: 'Pop',
  },
  {
    artistName: 'Wireless Festival',
    venueName: 'Finsbury Park',
    venueCity: 'London',
    venueCountry: 'UK',
    date: new Date('2026-07-10'),
    genre: 'Hip-Hop',
  },
  {
    artistName: 'Splendour in the Grass',
    venueName: 'North Byron Parklands',
    venueCity: 'Byron Bay',
    venueCountry: 'Australia',
    date: new Date('2026-07-24'),
    genre: 'Alternative',
  },
  {
    artistName: 'Olivia Dean',
    venueName: 'Accor Arena',
    venueCity: 'Paris',
    venueCountry: 'France',
    date: new Date('2026-06-17'),
    genre: 'Soul',
  },
  {
    artistName: 'Ezra Collective',
    venueName: 'Roundhouse',
    venueCity: 'London',
    venueCountry: 'UK',
    date: new Date('2026-09-16'),
    genre: 'Jazz',
  },
  {
    artistName: 'The Roots',
    venueName: "L'Olympia",
    venueCity: 'Paris',
    venueCountry: 'France',
    date: new Date('2026-07-06'),
    genre: 'Hip-Hop',
  },
  {
    artistName: 'The Weeknd',
    venueName: 'Estadio Riyadh Air Metropolitano',
    venueCity: 'Madrid',
    venueCountry: 'Spain',
    date: new Date('2026-08-28'),
    genre: 'R&B',
  },
   {
    artistName: 'BLACKPINK',
    venueName: 'Tokyo Dome',
    venueCity: 'Tokyo',
    venueCountry: 'Japan',
    date: new Date('2026-01-16'),
    genre: 'K-Pop',
  },
  {
    artistName: 'Khalid',
    venueName: 'Salle Pleyel',
    venueCity: 'Paris',
    venueCountry: 'France',
    date: new Date('2026-10-18'),
    genre: 'R&B',
  },

  {
    artistName: 'GIVEON',
    venueName: 'OVO Wembley',
    venueCity: 'London',
    venueCountry: 'UK',
    date: new Date('2026-10-29'),
    genre: 'R&B',
  },
  {
   artistName: 'A$AP Rocky',
    venueName: 'Avicii Arena',
    venueCity: 'Stockholm',
    venueCountry: 'Sweden',
    date: new Date('2026-09-21'),
    genre: 'Hip-Hop',
  },
  {
   artistName: 'J Cole',
    venueName: 'Avicii Arena',
    venueCity: 'Stockholm',
    venueCountry: 'Sweden',
    date: new Date('2026-11-11'),
    genre: 'Hip-Hop',
  },
  {
   artistName: 'Karol G',
    venueName: 'Stadio San Siro',
    venueCity: 'Milan',
    venueCountry: 'Italy',
    date: new Date('2026-09-21'),
    genre: 'Pop',
  },

  {
   artistName: 'A$AP Rocky',
    venueName: 'Avicii Arena',
    venueCity: 'Stockholm',
    venueCountry: 'Sweden',
    date: new Date('2026-09-21'),
    genre: 'Hip-Hop',
  },

]

function mapToEventSchema(apiEvent) {
  const venue = apiEvent._embedded?.venues?.[0]
  return {
    artistName: apiEvent.name,
    venueName: venue?.name || 'Unknown venue',
    venueCity: venue?.city?.name || 'Unknown city',
    venueCountry: venue?.country?.name || 'Unknown country',
    date: apiEvent.dates?.start?.localDate
      ? new Date(apiEvent.dates.start.localDate)
      : new Date(),
    genre: apiEvent.classifications?.[0]?.genre?.name || 'Music',
    link: apiEvent.url,
  }
}

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log('MongoDB connected')

    await Event.deleteMany({})
    await Event.insertMany(handTypedEvents)

    console.log(`Seeded ${handTypedEvents.length} events`)

  } catch (error){
    console.error('Seed failed:', error.message)

  } finally {
    mongoose.disconnect()
  }
}

    
seed()
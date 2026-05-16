const express = require('express');
const fetch = require('node-fetch');
const app = express();
const port = 3000;
const { MongoClient, ObjectId } = require('mongodb');
const http = require('http');
const { Server } = require('socket.io');
let connectedUsers = {};
const uri = 'mongodb+srv://olia6olia11:06112005olR@cluster0.qvdjpfq.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';
const client = new MongoClient(uri);
let songsCollection;
app.use(express.json());
const cors = require('cors');
app.use(cors());
app.get('/', (req, res) => {
  res.send('BAIngerX backend is running!');
});
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*"
  }
});
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);
  
  socket.on('registerUser', (userId) => {
    connectedUsers[userId] = socket.id;
    console.log(`User ${userId} registered with socket ${socket.id}`);
  });

  socket.on('disconnect', () => {
    // Clean up disconnected users
    Object.keys(connectedUsers).forEach(userId => {
      if (connectedUsers[userId] === socket.id) {
        delete connectedUsers[userId];
      }
    });
  });
});
async function connectToDB() {
  try {
    await client.connect();
    const db = client.db('baingerx');  
    songsCollection = db.collection('songs'); 
    console.log('Connected to MongoDB');
  } catch (err) {
    console.error(err);
  }
}

connectToDB();
async function getUserHistory(userId, limit = 5) {
  return await songsCollection
    .find({ userId })
    .sort({ _id: -1 }) 
    .limit(limit)
    .toArray();
}
function createChatPromptFromHistory(history) {
  const songList = history.map(s => `${s.title} by ${s.artist}`).join('\n');
  return `
You are a music recommendation expert. A user has recently listened to the following songs:

${songList}

Recommend 5 songs that are very similar in style, genre, and mood to the ones above, but have just been released. Only include brand-new songs released recently.

Return them as a JSON array in this format:
[
  {
    "title": "Song Title",
    "artist": "Artist Name",
    "description": "Why it’s similar and fresh",
    "previewUrl": "spotify preview link"
  },
  ...
]`;
}
async function getWeeklyRecommendations(history) {
  const prompt = createChatPromptFromHistory(history);

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: "gpt-4o",
      messages: [
        { role: "system", content: "You are a music recommendation assistant." },
        { role: "user", content: prompt }
      ],
      temperature: 0.8
    })
  });

  const data = await response.json();
  const match = data.choices[0].message.content.match(/\[\s*{[\s\S]*?}\s*\]/);
  return JSON.parse(match[0]);
}

app.post('/recommend', async (req, res) => {
  const { purpose, genres, mood, tempo, prompt, userId } = req.body;
  console.log('User input received:', { purpose, genres, mood, tempo, prompt });
  const socketId = connectedUsers[userId];
  const request = `
You are a music recommendation AI.
Recommend 5 songs based on:
- Genres: ${genres && genres.length ? genres.join(', ') : 'any'}
- Tempos: ${tempo && tempo.length ? tempo.join(', ') : 'any'}
- Purpose: ${purpose || 'general listening'}
- Mood of music: ${mood && mood.length ? mood.join(', ') : 'any'}
- User input: "${prompt || 'none'}"

Return the result as a JSON array in this format:
[
  {
    "title": "Song Title",
    "artist": "Artist Name",
    "description": "2-3 sentences about why this song matches parameters.",
    "previewUrl": "spotifyPreviewUrl"
  }
]
`;

  try {
    if (socketId) {
      io.to(socketId).emit('generation-progress', {
        status: 'started',
        progress: 0,
        message: 'Starting recommendation engine...'
      });
    }
    await new Promise(resolve => setTimeout(resolve, 500));
    if (socketId) {
      io.to(socketId).emit('generation-progress', {
        status: 'processing',
        progress: 25,
        message: 'Analyzing your preferences...'
      });
    }

    await new Promise(resolve => setTimeout(resolve, 500));
    if (socketId) {
      io.to(socketId).emit('generation-progress', {
        status: 'processing',
        progress: 50,
        message: 'Querying music database...'
      });
    }
    const OPENAI_API_KEY = 'sk-proj-...';

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-4o",
        messages: [
          { role: "system", content: "You are a music recommendation assistant." },
          { role: "user", content: request }
        ],
        temperature: 0.8
      })
    });

    const data = await response.json();

    if (!data.choices || !data.choices[0] || !data.choices[0].message || !data.choices[0].message.content) {
      return res.status(500).json({ error: "Unexpected response format from OpenAI." });
    }

    let rawText = data.choices[0].message.content.trim();
    const match = rawText.match(/\[\s*{[\s\S]*?}\s*\]/);
    if (!match) {
      return res.status(500).json({ error: "Could not parse OpenAI response." });
    }

    const songs = JSON.parse(match[0]);

    if (userId) {
      for (const song of songs) {
        const exists = await songsCollection.findOne({
          title: song.title,
          artist: song.artist,
          userId

        });
        console.log("Saving song to history for", userId, song.title);
        if (!exists) {
          await songsCollection.insertOne({
            ...song,
            previewUrl: song.previewUrl,
            userId
          });
        }
      }
    };
    if (socketId) {
      io.to(socketId).emit('generation-progress', {
        status: 'complete',
        progress: 100,
      });
    };

    return res.json({
      songs: songs.map(song => ({
        description: song.description,
        song_url: song.previewUrl,
        title: song.title,
        artist: song.artist
      }))
    });

  } catch (err) {
    console.error("OpenAI error:", err);
    return res.status(500).json({ error: "Failed to get recommendations from OpenAI." });
  }
});



app.get('/history/:userId', async (req, res) => {
  const userId = req.params.userId;
  try {
    const songs = await songsCollection.find({ userId }).toArray();
    res.json({ history: songs });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch user history' });
  }
});

app.post('/history', async (req, res) => {
  const song = req.body;

  if (!song.userId) {
    return res.status(400).json({ error: 'Missing userId' });
  }

  try {
    const result = await songsCollection.insertOne(song);
    res.json({ message: 'Track saved', id: result.insertedId });
  } catch (err) {
    res.status(500).json({ error: 'Failed to save song' });
  }
});

app.delete('/history/:id', async (req, res) => {
  const id = req.params.id;
  try {
    await songsCollection.deleteOne({ _id: new ObjectId(id) });
    res.json({ message: 'Track deleted', id });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete song' });
  }
});

server.listen(port, () => {
  console.log(`BAIngerX backend is listening at http://localhost:${port}`);
});
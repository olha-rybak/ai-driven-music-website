<template>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>BAIngerX</title>
  <link rel="stylesheet" href="styles.css">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Zen+Dots&display=swap" rel="stylesheet">

  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
  <div class = 'background' >
            <h1> BAIngerX</h1>
            <h2>Smart music recommendations <br> & vibe-based matching with AI.</h2>
            <img src = '/bainger_cute.png' alt = 'bAInger' >
            <button id="hamburger-icon">☰</button>
            <nav>
                <ul>
                    <li><a href = '#'>Home</a></li>
                    <li><a href = '#info'>About BAIngerX</a></li>
                    <li><a href = '#generator'>BAIngerX recommender</a></li>
                    <li><a href = '#classifier'>VibeMatch with BAIngerX</a></li>
                    <li><a href = '#contact'>Contact us</a></li>
                </ul>
            </nav>
        </div>
            <section id = 'info'>
                <img src = '/bainger_cute.png' alt = 'bAInger' >
                <h2>About us</h2>
                <p>BAIngerX is your ultimate AI-powered music tool, combining two powerful 
                    features in one seamless experience: a smart recommender that generates 
                    custom song suggestions based on your selected genre, mood, tempo, or purpose, 
                    and a vibe matcher that analyzes uploaded images to suggest tracks matching the 
                    visual aesthetic and emotion. Whether you're curating a playlist, discovering 
                    hidden gems, or just vibing with art and sound, BAIngerX helps every mood become 
                    a certified BAInger. </p>
            </section>

            <section id = 'generator' class = 'generator'>
                <h3>BAInderX recommender</h3>
                <form @submit.prevent="recommendSongs">
                <section>
                    <b><label for = 'purpose'> Select your goal:</label></b><br>
                    <select class = 'box' id = 'purpose' name = 'purpose'>
                        <option selected disabled hidden></option>
                        <option>Gym</option>
                        <option>Relax and meditation</option>
                        <option>Background music</option>
                        <option>Study</option>
                        <option>Party</option>
                        <option>Other</option>
                </select>
                </section>
                <section>
                    <b><label for = 'genre'> Genre:</label></b><br>
                    <div class = 'select_mul'>
                        <GenreMoodOptions
                            v-for="genre in genres"
                            :key="genre.value"
                            :name="'genre'"
                            :value="genre.value"
                            :img="genre.img"
                            />
                    </div>
                </section>
                <section>
                <b><label for = 'tempos'> Tempo:</label></b><br>
                <div class="tempos"> 
                    <label>
                      <input type="checkbox" name = 'tempo' value="Slow">
                      <span>Slow</span>
                    </label>
                    <label>
                      <input type="checkbox" name = 'tempo' value="Medium">
                      <span>Medium</span>
                    </label>
                    <label>
                      <input type="checkbox" name = 'tempo' value="Fast">
                      <span>Fast</span>
                    </label>
                  </div>
                </section>
                <section>
                    <b><label for = 'mood'> Mood:</label></b><br>
                    <div class = 'select_mul'>
                        <GenreMoodOptions
                            v-for="mood in moods"
                            :key="mood.value"
                            :name="'mood'"
                            :value="mood.value"
                            :img="mood.img"
                            />
                    </div>
                    </section>
                <section>
                    <b><label for = 'prompt'>Add your prompt or name the artist/song you liked</label></b><br>
                    <textarea class="box" rows="4" cols="50"></textarea>
                </section>
                <input type="submit" value="Recommend">
                </form>
                <div v-if="generationStatus.active" class="progress-container">
                  <div class="progress-bar" :style="{ width: generationStatus.progress + '%' }"></div>
                  <p>{{ generationStatus.message }}</p>
                  <p>{{ generationStatus.progress }}% complete</p>
                </div>
                <section id = 'song'>
                    <h3>Your history:</h3>
                    <table>
                        <thead>
                            <tr>
                                <th> Your track</th>
                                <th class = 'big-screen'> Song description</th>
                                <th class = 'big-screen'> Delete </th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr v-for="(song, index) in songs" :key="index">
                                <td><audio :src="song.previewUrl" controls></audio><br> Artist: {{ song.artist }}<br> Title: {{ song.title }}</td>
                                <td class = 'big-screen'> {{ song.description }}</td>
                                <td><input @click="deleteSong(index)" type="submit" value="Delete" class = 'small-screen'></td>
                                <td class = 'big-screen' @click="deleteSong(index)"><input type="submit" value="Delete"></td>
                            </tr> 
                        </tbody>
                    </table>
                </section>
            </section>

            <section id = 'classifier' class = 'generator'>
                <h3>VibeMatch with BAIngerX</h3>
                <form @submit.prevent="recommendVibe">
                <div class = 'one-line' id = 'inline'>
                  <section>
                      <p>Which genre you would like <br> to match vibes:</p>
                      <div id = 'classify'> 
                          <label>
                            <input type="radio" name = 'vibe_genre' value="HipHop/rap">
                            <span>Hip hop/rap</span>
                          </label>
                          <label>
                              <input type="radio" name = 'vibe_genre' value="Ambient">
                              <span>Ambient</span>
                          </label>
                          <label>
                              <input type="radio" name = 'vibe_genre' value="Pop">
                              <span>Pop</span>
                          </label>
                          <label>
                              <input type="radio" name = 'vibe_genre' value="Jazz/blues/country">
                              <span>Jazz/ blues/country</span>
                          </label>
                          <label>
                              <input type="radio" name = 'vibe_genre' value="Rock">
                              <span>Rock</span>
                          </label>
                          <label>
                              <input type="radio" name = 'vibe_genre' value="Other">
                              <span>Other</span>
                          </label>
                      </div> 
                  </section>
                  <section id = 'file'>
                      <label class = 'file' for = 'file'>
                          <p>Add your photo here</p>
                          <input type="file" id = 'photo' accept=".jpg,.jpeg,.png,.webp,.gif,.bmp,.tiff,.tif" >
                      </label>
                      <input type="submit" value="Find out" id = 'find-out'>
                  </section>
                  <section id = 'output'>
                      <p> Output:</p>
                      <div id = 'output-box'>
                          <p> Song: {{vibe_song.title}} <br> Artist: {{vibe_song.artist}} <br> {{vibe_song.description}}</p>
                      </div>
                  </section>
                </div>
                </form>
            </section>
            <section id = 'contact' class = 'generator'>
                <h2>Contact us</h2>
                <a href="https://www.facebook.com" target="_blank" ><i class="fab fa-facebook"></i></a> 
                <a href="https://www.instagram.com" target="_blank"> <i class="fab fa-instagram"></i></a>    
                <a href="https://www.twitter.com" target="_blank"> <i class="fab fa-x-twitter"></i></a>

            </section>
      <footer>
        <p> &copy; 2025 - Olha Rybak - k12340313 - Project for Introduction to Full Stack Web Development</p>
    </footer>
</template>

<script>
import GenreMoodOptions from './components/options.vue';
import { io } from "socket.io-client";
const socket = io("http://localhost:3000");



export default{
    components: {
        GenreMoodOptions
    },
    data() {
        return {
        songs: [],
        vibe_song: [],
        genres: [
            {value: "Hip hop", img: "hiphop.jpg" }, 
            {value: "Trap", img: "trap.jpg" },
            {value: "Drill", img: "drill.jpg" },
            {value: "R&B", img: "r_and_b.jpg" },
            {value: "Acoustic", img: "acoustic.jpg" },
            {value: "Rock", img: "rock.jpg" },
            {value: "Ambient", img: "ambient.jpg" },
            {value: "Electronic", img: "electronic.jpg" },
            {value: "Latin", img: "latina.jpg" },
            {value: "Country", img: "country.jpg" },
            {value: "Phonk", img: "phonk.jpg" },
            {value: "Blues", img: "blues.jpg" },
            {value: "Jazz", img: "jazz.jpg" },
            {value: "Pop", img: "pop.jpg" },
        ],
        moods: [
            {value: "Energetic", img: "energetic.jpg" },
            {value: "Chill & Relaxed", img: "chill.jpg" },
            {value: "Sad & Emotional", img: "sad.jpg" },
            {value: "Uplifting/Happy", img: "happy.jpg" },
            {value: "Aggressive", img: "aggresive.jpg" },
            {value: "Romantic", img: "romantic.jpg" },
        ],
        userId: localStorage.getItem("userId") || "",
        generationStatus: {
          progress: 0,
          message: '',
          active: false
        }
        };
        
    },
    async mounted() {
      await this.loadUserHistory();
      if (this.userId) {
          socket.emit('registerUser', this.userId);
        }

        socket.on('generation-progress', (update) => {
          this.generationStatus = {
            progress: update.progress,
            message: update.message || '',
            active: update.status !== 'complete'
          };
          
          if (update.songs) {
            this.songs = [...this.songs, ...update.songs];
          }
          
          // Auto-hide after completion
          if (update.status === 'complete') {
            setTimeout(() => {
              this.generationStatus.active = false;
            }, 3000);
          }
        });
    },

    methods: {
        async loadUserHistory() {
          const userId = localStorage.getItem("userId");
          if (userId) {
            try {
              const response = await fetch(`http://localhost:3000/history/${userId}`);
              const data = await response.json();
              this.songs = data.history || [];
            } catch (error) {
              console.error("Failed to load history:", error);
            }
          }
        },
        async deleteSong(index) {
          const song = this.songs[index];
          
          try {
            await fetch(`http://localhost:3000/history/${song._id}`, {
              method: "DELETE"
            });
            this.songs.splice(index, 1);
          } catch (error) {
            console.error("Failed to delete song:", error);
          }
        },
        async recommendSongs(){
            const purpose = document.querySelector('select[name = "purpose"]').value;
            const genres = Array.from(document.querySelectorAll('input[name = "genre"]:checked')).map(el => el.value);
            const tempos = Array.from(document.querySelectorAll('input[name = "tempo"]:checked')).map(el => el.value);
            const mood = Array.from(document.querySelectorAll('input[name = "mood"]:checked')).map(el => el.value);
            const prompt = document.querySelector('textarea').value;
            const userId = localStorage.getItem("userId");
            const response = await fetch("http://localhost:3000/recommend", {
              method: "POST",
              headers: {
                  "Content-Type": "application/json"
              },
              body: JSON.stringify({
                  purpose,
                  genres,
                  tempo: tempos,
                  mood,
                  prompt,
                  userId
              })
            });
            const data = await response.json();

            const newSongs = data.songs.map(song => ({
              _id: song._id, 
              description: song.description,
              previewUrl: song.previewUrl || song.song_url,
              title: song.title,
              artist: song.artist
            }));

            this.songs = [...this.songs, ...newSongs];

            

        }
        }}
        
    

</script>

<style>
html{
  scroll-behavior: smooth;
}
* {
  box-sizing: border-box;
}
.background {
    width: 100vw;
    height: 100vh;
    position: relative;
    overflow: hidden;
    background-image: url('@/assets/city.JPEG');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
  }

nav {
    margin: 20px 0;
    position: fixed;
    background-color: rgb(0,0,0,0);
    border-radius: 4px;
    padding: 10px 15px;
    top: 0px;  
    right: 0;
    z-index: 1;
  }
  
  nav ul {
    list-style-type: none;
    padding: 0;
    margin: 0;
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    flex-wrap: wrap;
    align-items: center;
  }
  
  nav li {
    background-color: rgba(251, 250, 250, 0.65);
    min-width: fit-content;
    border: 2px solid rgba(248, 248, 249, 0.5); 
    border-radius: 15px; 
    padding: 5px;
    box-shadow: 0 0 40px rgba(247, 247, 248, 0.4);
    transition: box-shadow 0.3s ease-in-out;
    font-family: 'Zen Dots';
    font-size: 15.5px;
  }
  nav li:hover {
    background-color: rgba(180, 218, 247, 0.4);
    box-shadow: 0 0 15px rgba(173, 211, 252, 0.595), 0 0 30px rgba(173, 211, 252, 0.595);
    border-color: rgba(145, 200, 252, 0.8); 
}
  
  nav a {
    display: block;
    padding: 8px 12px;
    text-decoration: none;
    color: #212529;
    border-radius: 4px;
    transition: background-color 0.2s ease;
  }
  #hamburger-icon{
    display: none;
    font-size: 30px;
    background: transparent;
    border: transparent;
  }
  .background img{
    position: absolute;
    height: 100vh;
    filter: drop-shadow(-40px 40px 50px rgba(0, 0, 0, 0.7)) ;
    margin-left: 4%;
    z-index: 1;
}
.background h1{
    position: absolute;
    top: 26%; 
    left: 45%; 
    font-size: 80px;
    color: white;
    font-family: "Zen Dots", sans-serif;

}
.background h2{
    position: absolute;
    top: 49%; 
    left: 35%; 
    font-size: 45px;
    color: white;
    font-family: "Zen Dots", sans-serif;
    text-align: center;
}
html, body {
  margin: 0;
  padding: 0;
  overflow-x: hidden;
}
#info{
    width: 100vw;
    height: 100vh;
    position: relative;
    background: 
        linear-gradient(to bottom, rgba(255, 0, 0, 0), rgb(3, 2, 33)), 
        url('@/assets/city2.JPEG');
    background-size: cover; 
    background-position: center;
    background-repeat: no-repeat;
}
#info h2{
  position: absolute;
  top: 7%;
  left: 48%; 
  font-size: 80px;
  color: white;
  font-family: "Zen Dots", sans-serif;

}
#info p{
  position: absolute;
  top: 29%; 
  left: 40%; 
  font-size: 25px;
  color: rgb(252, 252, 252);
  font-family: "Zen Dots", sans-serif;
  text-align: center;
  width: 45%;
  border: 2px solid  rgba(145, 200, 252, 0.8); 
  border-radius: 15px; 
  padding: 25px; 
  box-shadow:  0 0px rgba(173, 211, 252, 0.595), 0 0 50px rgba(173, 211, 252, 0.595); 
  
}

#info img{
  position: absolute;
  height: 100vh;
  filter: drop-shadow(-40px 40px 50px rgba(0, 0, 0, 0.7)) ;
  margin-left: 4%;

}
.generator{
  width: 100vw;
  position: relative;
  background-color: rgb(241, 241, 246);
  padding-top: 7%;
  background-color: rgb(3, 2, 33);
  margin: 0;
}
.generator h3{
  position: relative;
  font-family: "Zen Dots", sans-serif;
  color: rgb(249, 249, 249);
  font-size: 40px;
  text-align: center;
  margin-top: 0%;
  width: 100%;
  text-shadow: 0 0 10px rgba(173, 211, 252, 0.8),
  0 0 20px rgba(173, 211, 252, 0.6),
  0 0 30px rgba(173, 211, 252, 0.4),
  0 0 40px rgba(173, 211, 252, 0.2);
}
.generator label{
  display: block;
  position: relative;
  font-family:"Zen Dots", sans-serif;
  color: rgb(173, 211, 252);
  font-size: 30px;
  
}
.box{
  padding: 12px;
  font-size: 16px;
  font-weight: bold;
  border: none;
  border-radius: 5px;
  background: linear-gradient(145deg, #f3f3f3, rgba(202, 223, 246, 0.688));
  box-shadow: 4px 4px 10px #aaa, -4px -4px 10px #ffffffec;
  cursor: pointer;
  transition: all 0.2s;
  font-family: "Zen Dots", sans-serif;
  margin-bottom: 3%;
}
.purpose option{
  font-family: "Zen Dots", sans-serif;
  border: none;
  border-radius: 5px;
}
form{
  position:relative;
  left: 2%;
}
.select_mul{
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
}
.genre-option {
  width: 15%;
  height: 20%;
  border-radius: 10px;
  overflow: hidden;
  cursor: pointer;
  text-align: center;
  border: 3px solid transparent;
  transition: 0.3s;
  background: #302d42;
}
.genre-option input{
  display: none;
}
.genre-option span{
  font-size: 20px;
  color: rgb(252, 252, 252);
}
.genre-option:hover {
  border-color: rgba(145, 200, 252, 0.8);
  box-shadow: 0 0px rgba(173, 211, 252, 0.8), 0 0 50px rgba(173, 211, 252, 0.8);
}
.genre-option input:checked + img {
  filter: grayscale(100%);
}
.genre-option input:checked ~ span {
  color:rgb(122, 188, 250);
}
.genre-option img {
  width: 100%;
  height: 80%;
  object-fit: cover;
}
.one-line {
  margin-top: 3%;
  display: flex;
  gap: 37px;
  margin-left: 35px;
}
.tempos{
  display: flex;
  gap: 5%;
  justify-content: center;
  flex-wrap: wrap;
  margin: 50px;
}
.tempos span{
  font-family: "Zen Dots", sans-serif;
  color:#f3f3f3;
  font-size: 50px;
  border: 3px transparent;
  border-radius: 15px;
  background: #302d42;
  padding: 10px;
}
.tempos span:hover{
  text-shadow: 0 0 10px rgba(173, 211, 252, 0.8),
  0 0 20px rgba(173, 211, 252, 0.6),
  0 0 30px rgba(173, 211, 252, 0.4),
  0 0 40px rgba(173, 211, 252, 0.2);
}
.tempos input {
  display: none;
}
.tempos input:checked ~ span {
  color:rgb(145, 200, 252);
  box-shadow: 0 0px rgba(173, 211, 252, 0.8), 0 0 50px rgba(173, 211, 252, 0.8);
}
.file {
  border: 3px solid rgb(145, 200, 252);
  border-radius: 20px;
  background: rgba(0, 0, 0, 0.5);
  padding: 40px;
  text-align: center;
  color: #f3f3f3;
  font-family: "Zen Dots", sans-serif;
  font-size: 20px;
  width: 50%;
  margin-bottom: 25px;
  left: 23%;
}
.file:hover {
  border-color: rgb(145, 200, 252);
  background: #302d42;
  box-shadow:0 0px rgba(173, 211, 252, 0.8), 0 0 50px rgba(173, 211, 252, 0.8);
}
input[type="file"] {
  display: none;
}
#inspo {
  display: flex;
}
input[type = 'submit']{
  font-family: "Zen Dots", sans-serif;
  font-size: 20px;
  color: rgb(145, 200, 252);
  background-color: transparent;
  border: 2px solid rgb(145, 200, 252);
  border-radius: 10px;
  padding: 12px 30px;
  cursor: pointer;
}
input[type = 'submit']:hover {
  background-color: rgba(0, 255, 255, 0.1);
  box-shadow:0 0px rgba(173, 211, 252, 0.8), 0 0 50px rgba(173, 211, 252, 0.8);
}
table {
  border-collapse: collapse;
  margin:0 auto;
  border-top: 3px solid rgb(145, 200, 252);
  width:90%;
}
th, td{
  font-family: "Zen Dots", sans-serif;
  color: rgb(145, 200, 252);
  text-align: center;   
  vertical-align: middle;
}
td{
  border-top: 3px solid rgb(145, 200, 252);
}

#stars.tempos span{
  background: transparent;
  font-size: 30px;
  height: 100%;
}

#stars.tempos input:checked ~ span{
  box-shadow:0 0px rgba(173, 211, 252, 0.0), 0 0 50px rgba(173, 211, 252, 0.0);
  text-shadow: 0 0 10px rgba(173, 211, 252, 0.8),
  0 0 20px rgba(173, 211, 252, 0.6),
  0 0 30px rgba(173, 211, 252, 0.4),
  0 0 40px rgba(173, 211, 252, 0.2);
}
#classifier{
  width: 100vw;
  height: 100vh;
  position: relative;
  background: 
      linear-gradient(to top, rgba(255, 0, 0, 0), rgb(3, 2, 33)), 
      url('@/assets/city.JPEG');
  background-size: cover; 
  background-position: center;
  background-repeat: no-repeat;
}
#classify{
  display: flex;
  flex-direction: column;
  gap: 37px;

}
#classify span{
  font-family: "Zen Dots", sans-serif;
  color:#f3f3f3;
  font-size: 25px;
  border: 3px transparent;
  border-radius: 15px;
  background: rgba(0, 0, 0, 0.5);
  padding: 15px;
}
#classify span:hover{
  text-shadow: 0 0 10px rgba(173, 211, 252, 0.8),
  0 0 20px rgba(173, 211, 252, 0.6),
  0 0 30px rgba(173, 211, 252, 0.4),
  0 0 40px rgba(173, 211, 252, 0.2);
}
#classify input {
  display: none;
}
#classify input:checked ~ span {
  color:rgb(145, 200, 252);
  box-shadow: 0 0px rgba(173, 211, 252, 0.8), 0 0 50px rgba(173, 211, 252, 0.8);
}
.one-line{
  gap: 9px;
}
.one-line p{
  font-family: "Zen Dots", sans-serif;
  color:rgb(145, 200, 252);
  font-size: 25px;
  padding: 5px;

}
#find-out{
  position: relative;
  background: rgba(0, 0, 0, 0.5);
  left: 26%;
}
#file{
  margin-top: 11vh;
  width: 40%;
}
#output{
  margin-left: 0;
  
}
#output-box {
  border: 2px solid rgb(145, 200, 252);
  background-color: rgba(0, 0, 0, 0.5);
  padding-left: 20px;
  padding-bottom: 200px;
  border-radius: 20px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
  min-height: 100px;
  text-align: center;
}
#contact {
  background-color: #1f1c2e;
  padding: 40px;
  border-radius: 20px;
  width: 80%;
  max-width: 800px;
  margin: 50px auto;
  box-shadow: 0 0 15px rgba(0, 0, 0, 0.4);
  font-family: "Zen Dots", sans-serif;
  text-align: center;
}

#contact h2 {
  font-size: 36px;
  margin-bottom: 30px;
  color: #91c8fc;
}

#contact a i {
  color: #91c8fc;
  text-decoration: none;
  transition: 0.2s;
  font-size: 30px;
  margin-right: 20px;
}

#contact a:hover i{
  color: #fff;
  text-shadow: 0 0 5px #91c8fc;
}

footer {
  background-color: #15121e;
  color: #aaa;
  text-align: center;
  padding: 20px;
  font-size: 14px;
  font-family: "Zen Dots", sans-serif;
  margin-top: 60px;
  border-top: 1px solid #333;
}
.small-screen{
  display: none;
}
#stars-small{
  display: none;
}
.progress-container {
  position: fixed;
  bottom: 20px;
  left: 20px;
  background: white;
  padding: 15px;
  border-radius: 8px;
  box-shadow: 0 0 10px rgba(0,0,0,0.2);
  z-index: 1000;
}

.progress-bar {
  height: 5px;
  background: #91c8fc;
  transition: width 0.3s ease;
}
@media (max-width: 820px){
  nav{
    display: none;
  }
  #hamburger-icon{
    display: inline;
  }
  .background img{
    height: 65vh;
    bottom: 0;
    margin-left: 0;
  }
  .background h1, #info h2{
    top: 5%; 
    left: 22%;
    font-size: 40px;
    text-shadow: 0 0 10px rgba(140, 184, 233, 0.8),
    0 0 30px rgba(151, 185, 221, 0.6),
    0 0 30px rgba(142, 173, 206, 0.4),
    0 0 40px rgba(142, 172, 204, 0.2);
}

  .background h2{
      position: absolute;
      top: 16%;
      left: 6%; 
      font-size: 25px;
      font-weight: 500;
  }
  #info img {
    display: none;
  }
  #info p{
    position: absolute;
    top: 17%; 
    left: 10%; 
    font-size: 18px;
    width: 85%;
    padding: 15px; 
    
  }
  .generator h3{
    font-size: 25px;
    margin-top: 19px;
    margin-bottom: 19px;
  }
  .generator label {
    font-size: 20px;
  }
  .box{
    width: 94%;
    margin-right: 5%
  }
  .one-line{
    gap: 9px;
    margin-top: 10%;
  }
  .select_mul{
    display: flex;
    flex-wrap: wrap;
    gap: 7px;
    justify-content: center;
    margin-right: 5%;
  }
  .genre-option {
    width: 30%;
    margin-bottom: 20px;;
  }
  .genre-option span{
    font-size: 15px;
  }
  .tempos{
    margin: 15px;
    margin-bottom: 30px;
  }
  .tempos span{
    font-size: 20px;
    padding: 9px;
  }
  .file {
    padding: 0;
    font-size: 12px;
    width: 80%;
    height: 15vh;
    margin: 10px;
    left:6%;
  }
  input[type = 'submit']{
    font-size:16px;
    margin: 0 auto;
  }
  .big-screen {
    display: none;
  }
  .small-screen{
    display: flex;
    margin-bottom: 105px;
  }
  #stars-small{
    display: flex;
  }
  audio{
    margin-top: 15px;
  }
  #classify{
    gap: 10px;
  }
  #inline{
    display: inline;
  }
  #inline p{
    margin: 0px;
    font-size: 14px;
  }
  #inline span{
    font-size: 14px;
    padding: 7px;
  }
  #file {
    margin-top: 2vh;
    width: 80%;
    margin-left: 10%;
  }
  #output-box {
    padding-left: 200px;
    padding-bottom: 120px;

  }
  #contact {
    padding: 20px;
    width: 90%;
  }
  #contact h2 {
    font-size: 20px;
    margin-bottom: 20px;
  }
  
  #contact a i {
    font-size: 25px;
  }
  footer {

    font-size: 10px;
  }
}

</style>
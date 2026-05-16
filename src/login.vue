<template>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>BAIngerX</title>

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Zen+Dots&display=swap" rel="stylesheet">

  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
  <div class = 'background' >
            <h1> Welcom to BAIngerX</h1>
            <img src = '/bainger_cute.png' alt = 'bAInger' >
                <div class="blue-glow"></div>

                <div class="login-box">
                <h2>Login</h2>
                <form @submit.prevent="handleLogin">
                    <input v-model="email" type="email" placeholder="Email" required />
                    <input v-model="password" type="password" placeholder="Password" required />
                    <button type="submit">Log In</button>
                </form>
                </div>
        </div>



  <p class="signup-link">
    Don’t have an account?
    <router-link to="/signup">Sign up</router-link>
  </p>
            
</template>

<script scoped>
export default {
    name: 'LoginPage',
  data() {
    return {
      email: '',
      password: ''
    }
  },
methods: {
  async handleLogin() {
    const response = await fetch("http://localhost:3001/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: this.email, password: this.password })
    });

    const result = await response.json();

    if (response.ok) {
      localStorage.setItem("userId", this.email);
      sessionStorage.setItem("token", result.token); 
      this.$router.push("/");
    } else {
      alert("Invalid email or password");
    }
  }

  }
}
</script>

<style scoped>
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


  .background img{
    position: absolute;
    height: 100vh;
    filter: drop-shadow(-40px 40px 50px rgba(0, 0, 0, 0.7)) ;
    margin-left: 4%;
    z-index: 1;
}
.background h1{
    position: absolute;
    top: 6%;
    left: 35%; 
    font-size: 50px;
    color: rgb(24, 5, 75);
    font-family: "Zen Dots", sans-serif;
    text-shadow:
    0 0 5px rgba(59, 130, 246, 0.3),       
    0 0 10px rgba(59, 130, 246, 0.3),      
    0 0 20px rgba(248, 249, 250, 0.3);

}

html, body {
  margin: 0;
  padding: 0;
  overflow-x: hidden;
}


.blue-glow {
  position: relative;
  width: 320px;
  height: 320px;
  border-radius: 50%;
  background-color: rgba(59, 130, 246, 0.3);
  filter: blur(60px);
  transform: translateY(80px);
  z-index: 0;
  left: 50%;
  top: 30%
}

.login-box {
  position: relative;
  background-color: rgba(0, 0, 0, 0.7);
  color: white;
  padding: 2rem;
  border-radius: 1rem;
  max-width: 400px;
  width: 100%;
  z-index: 1;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.5);
  left: 50%;
}

.login-box h2 {
  position: relative;
  font-size: 30px;
  left:0%;
  margin-bottom: 1 rem;
}

.login-box input {
  display: block;
  width: 100%;
  padding: 0.6rem;
  margin-bottom: 1rem;
  border-radius: 0.4rem;
  border: 1px solid #4a5568;
  background-color: #2d3748;
  color: white;
}

.login-box input:focus {
  outline: none;
  border-color: #4299e1;
  box-shadow: 0 0 0 2px rgba(66, 153, 225, 0.5);
}

.login-box button {
  width: 100%;
  padding: 0.6rem;
  border: none;
  border-radius: 0.4rem;
  background-color: #3182ce;
  color: white;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.login-box button:hover {
  background-color: #2b6cb0;
}

.signup-link {
  text-align: center;
  margin-top: 1rem;
  font-size: 0.9rem;
}

.signup-link a {
  color: #63b3ed;
  text-decoration: none;
}

.signup-link a:hover {
  text-decoration: underline;
}

@media (max-width: 820px){
  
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

}

</style>

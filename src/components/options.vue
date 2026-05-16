<template>
  <label class="genre-option">
      <input type="checkbox" :name="name" :value="value" />
      <img :src="`/${img}`" :alt="value" />
      <span>{{ value }}</span>
  </label>
</template>

<script>
export default {
  name: 'GenreMoodOptions',
  props: {
    name: String,
    value: String,
    img: String

  }
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
h3 {
  margin: 40px 0 0;
}
ul {
  list-style-type: none;
  padding: 0;
}
li {
  display: inline-block;
  margin: 0 10px;
}
a {
  color: #42b983;
}
</style>

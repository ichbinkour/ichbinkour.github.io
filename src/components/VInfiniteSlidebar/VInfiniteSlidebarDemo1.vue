<template>
  <div>
    <v-infinite-slidebar
      :slideBarStyle="{
        background: '#42b883',
        color: 'white',
        'font-weight': 'bold',
        padding: '5px 0',
      }"
      duration="7s"
    >
      <span>This is a message !</span>
    </v-infinite-slidebar>
  </div>
</template>

<script>
import VInfiniteSlidebar from "v-infinite-slidebar";

export default {
  name: "demo1",
  components: {
    VInfiniteSlidebar,
  },
};
</script>

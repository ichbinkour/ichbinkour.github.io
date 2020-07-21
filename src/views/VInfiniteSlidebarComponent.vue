<template>
  <div>
    <h1 class="title is-1">v-infinite-slidebar</h1>
    <div>
      <div class="doc-div">
        <h3 id="introduction" class="title is-4 is-spaced bd-anchor-title">
          <a href="#introduction" class="bd-anchor-link">#</a>
          <span>Introduction</span>
        </h3>
        <hr class="hr" style="margin-bottom: 1em;" />
        <p>
          ✨ Infinite slidebar for awesome vue components ✨
        </p>
      </div>

      <div class="doc-div">
        <h3 id="documentation" class="title is-4 is-spaced bd-anchor-title">
          <a href="#documentation" class="bd-anchor-link">#</a>
          <span>Documentation</span>
        </h3>
        <hr class="hr" style="margin-bottom: 1em;" />

        <h4 id="installation" class="title is-5 is-spaced bd-anchor-title">
          <a href="#installation" class="bd-anchor-link">#</a>
          <span>Installation</span>
        </h4>
        <pre
          v-highlightjs
        ><code class="javascript">npm i v-infinite-slidebar</code></pre>

        <h4 id="usage" class="title is-5 is-spaced bd-anchor-title">
          <a href="#usage" class="bd-anchor-link">#</a>
          <span>Usage</span>
        </h4>
        <pre
          v-highlightjs="basicUsageTemplate"
        ><code class="javascript"></code></pre>

        <!-- DEMO -->
        <h4 id="demo" class="title is-5 is-spaced bd-anchor-title">
          <a href="#demo" class="bd-anchor-link">#</a>
          <span>Demo</span>
        </h4>
        <visb-demo1></visb-demo1>
        <pre v-highlightjs="demo1"><code class="javascript"></code></pre>
      </div>

      <div class="doc-div">
        <h3 id="api" class="title is-4 is-spaced bd-anchor-title">
          <a href="#api" class="bd-anchor-link">#</a>
          <span>API</span>
        </h3>
        <hr class="hr" style="margin-bottom: 1em;" />
        <div class="table-container">
          <table class="table is-bordered">
            <thead>
              <tr>
                <th>Props</th>
                <th>Type</th>
                <th>Default value</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td><code style="white-space: nowrap;">slideBarStyle</code></td>
                <td><code style="white-space: nowrap;">Object</code></td>
                <td>
                  <code style="white-space: nowrap;"><i>None</i></code>
                </td>
                <td>
                  This is the description of the prop
                </td>
              </tr>
              <tr>
                <td><code style="white-space: nowrap;">duration</code></td>
                <td><code style="white-space: nowrap;">String</code></td>
                <td><code style="white-space: nowrap;">15s</code></td>
                <td>
                  This is the description of the prop
                </td>
              </tr>
              <tr>
                <td><code style="white-space: nowrap;">direction</code></td>
                <td><code style="white-space: nowrap;">String</code></td>
                <td><code style="white-space: nowrap;">normal</code></td>
                <td>
                  This is the description of the prop
                </td>
              </tr>
              <tr>
                <td><code style="white-space: nowrap;">delay</code></td>
                <td><code style="white-space: nowrap;">String</code></td>
                <td><code style="white-space: nowrap;">0s</code></td>
                <td>
                  This is the description of the prop
                </td>
              </tr>
              <tr>
                <td><code style="white-space: nowrap;">paused</code></td>
                <td><code style="white-space: nowrap;">Boolean</code></td>
                <td><code style="white-space: nowrap;">false</code></td>
                <td>
                  This is the description of the prop
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import VisbDemo1 from "@/components/VInfiniteSlidebar/VInfiniteSlidebarDemo1";

export default {
  name: "VInfiniteSlidebarComponent",
  components: {
    VisbDemo1,
  },
  data() {
    return {
      basicUsageTemplate: `<template>
  <v-infinite-slidebar>
    <span>Item1</span>
    <span>Item2</span>
    <span>Item3</span>
    <span>Item4</span>
    <span>Item5</span>
  </v-infinite-slidebar>
</template>`,
      demo1: `<v-infinite-slidebar
  :slideBarStyle="{
    background: '#42b883',
    color: 'white',
    'font-weight': 'bold',
    padding: '5px 0',
  }"
  duration="7s"
>
  <span>This is a message !</span>
</v-infinite-slidebar>`,
    };
  },
};
</script>

<style lang="scss">
.bd-anchor-link {
  padding-right: 10px;
}
.doc-div {
  padding-bottom: 20px !important;
}
pre {
  margin-bottom: 20px;
}
</style>

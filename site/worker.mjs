// Worker kecil untuk hosting statis: seluruh permintaan dilayani dari aset hasil build.
export default {
  async fetch(request, env) {
    return env.ASSETS.fetch(request)
  },
}

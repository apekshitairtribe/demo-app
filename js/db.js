// Saving and loading trips. For now everything lives in this browser
// (localStorage). Later this file switches to the shared online store,
// which is why every function is already "async".

const DB = {
  _key: (id) => "swf:trip:" + id,

  async listTrips() {
    const trips = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k.startsWith("swf:trip:")) trips.push(JSON.parse(localStorage.getItem(k)));
    }
    return trips.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  },

  async getTrip(id) {
    const raw = localStorage.getItem(DB._key(id));
    return raw ? JSON.parse(raw) : null;
  },

  async saveTrip(trip) {
    localStorage.setItem(DB._key(trip.id), JSON.stringify(trip));
    return trip;
  },

  // Which person "you" are on this phone, per trip.
  getMe(tripId) {
    return localStorage.getItem("swf:me:" + tripId);
  },
  setMe(tripId, personId) {
    localStorage.setItem("swf:me:" + tripId, personId);
  },
};

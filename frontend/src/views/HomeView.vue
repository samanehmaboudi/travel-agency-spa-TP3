<template>
  <div class="min-h-screen bg-gradient-to-b from-blue-50 to-white py-12">
    <div class="container mx-auto px-4 text-center">
      <!-- Titre principal -->
      <h1 class="text-5xl md:text-6xl font-bold text-blue-900 mb-6 animate-fade-in">
        Bienvenue chez <span class="text-blue-600">Voyages Évasion</span>
      </h1>
      <p class="text-xl md:text-2xl text-gray-700 mb-10 max-w-3xl mx-auto">
        Réservez votre prochain séjour inoubliable : plages paradisiaques, aventures extrêmes ou découvertes culturelles.
      </p>

      <!-- Bouton d'action -->
      <router-link
        to="/packages"
        class="inline-block bg-blue-600 text-white font-semibold text-lg px-8 py-4 rounded-full shadow-lg hover:bg-blue-700 transform hover:scale-105 transition duration-300"
      >
        Découvrir nos forfaits
      </router-link>

      <!-- Cartes de présentation -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
        <div class="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition">
          <div class="text-5xl mb-4">Sun</div>
          <h3 class="text-2xl font-bold text-blue-800 mb-2">Plages & Détente</h3>
          <p class="text-gray-600">Sable fin, eaux turquoise, cocktails au bord de l’eau.</p>
        </div>
        <div class="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition">
          <div class="text-5xl mb-4">Mountain</div>
          <h3 class="text-2xl font-bold text-blue-800 mb-2">Aventure & Nature</h3>
          <p class="text-gray-600">Randonnées, rafting, sommets enneigés.</p>
        </div>
        <div class="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition">
          <div class="text-5xl mb-4">Landmark</div>
          <h3 class="text-2xl font-bold text-blue-800 mb-2">Culture & Histoire</h3>
          <p class="text-gray-600">Musées, temples, villes millénaires.</p>
        </div>
      </div>

      <!-- Témoignage -->
      <div class="mt-20 bg-blue-100 p-10 rounded-2xl max-w-4xl mx-auto">
        <p class="text-lg italic text-gray-700 mb-4">
          "Un voyage parfaitement organisé ! Bali était magique grâce à leur forfait tout inclus."
        </p>
        <p class="font-semibold text-blue-800">— Sophie L., cliente depuis 2023</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HomeView'
};
</script>

<style scoped>
.animate-fade-in {
  animation: fadeIn 1s ease-out;
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-20px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
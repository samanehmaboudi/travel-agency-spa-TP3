<template>
  <div class="min-h-screen bg-gray-50">
    <nav class="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-4 shadow-lg">
      <div class="container mx-auto flex justify-center space-x-8 text-lg font-medium">
        <router-link to="/" class="hover:underline">Accueil</router-link>
        <router-link to="/packages" class="hover:underline">Forfaits</router-link>
        <router-link to="/about" class="hover:underline">À propos</router-link>
      </div>
    </nav>
    <router-view class="container mx-auto p-6" />
  </div>
</template>
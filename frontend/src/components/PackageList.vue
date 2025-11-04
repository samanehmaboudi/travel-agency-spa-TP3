<template>
  <div class="p-4 space-y-8">
    <!-- Forfaits réels -->
    <div v-for="pkg in packages" :key="pkg.id" class="card">
      <div class="relative -m-6 mb-4 h-48 bg-gray-100 rounded-t-xl overflow-hidden">
        <img
          :src="pkg.image"
          :alt="pkg.name"
          class="w-full h-full object-cover"
          @error="imageErrors[pkg.id] = true"
        />
        <div v-if="imageErrors[pkg.id]" class="absolute inset-0 flex items-center justify-center bg-gray-200">
          <svg class="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
          </svg>
        </div>
      </div>

      <div class="space-y-3">
        <h3 class="text-xl font-bold text-blue-900">{{ pkg.name }}</h3>
        <p class="text-gray-600 text-sm truncate-2">{{ pkg.description }}</p>
        <div class="flex justify-between items-center">
          <span class="text-2xl font-bold text-green-600">
            {{ formatPrice(pkg.price) }}
            <span class="text-lg font-medium text-gray-700">
              {{ pkg.currency === 'CAD' ? '$' : pkg.currency === 'USD' ? '$' : 'Euro' }}
            </span>
          </span>
          <span class="text-xs bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-medium">
            {{ pkg.category }}
          </span>
        </div>
        <div class="flex gap-2 pt-2">
          <button @click="$emit('edit', pkg)" class="flex-1 btn btn-primary text-sm">Modifier</button>
          <button @click="$emit('delete', pkg.id)" class="flex-1 btn btn-danger text-sm">Supprimer</button>
        </div>
      </div>
    </div>

    <!-- DÉMOS AVEC BOUTONS -->
    <div v-for="demo in demoPackages" :key="'demo-' + demo.id" class="card opacity-90 border-dashed border-2 border-blue-300">
      <img :src="demo.image" :alt="demo.name" class="w-full h-48 object-cover rounded-t-xl -m-6 mb-4" />
      <div class="space-y-3">
        <h3 class="text-xl font-bold text-blue-900">{{ demo.name }}</h3>
        <p class="text-gray-600 text-sm truncate-2">{{ demo.description }}</p>
        <div class="flex justify-between items-center">
          <span class="text-2xl font-bold text-green-600">
            {{ formatPrice(demo.price) }}
            <span class="text-lg font-medium text-gray-700">
              {{ demo.currency === 'CAD' ? '$' : demo.currency === 'USD' ? '$' : 'Euro' }}
            </span>
          </span>
          <span class="text-xs bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-medium">
            {{ demo.category }}
          </span>
        </div>
        <div class="flex gap-2 pt-2">
          <button @click="$emit('edit', demo)" class="flex-1 btn btn-primary text-sm">Modifier</button>
          <button @click="deleteDemo(demo.id)" class="flex-1 btn btn-danger text-sm">Supprimer</button>
        </div>
        <p class="text-xs text-gray-500 italic text-center mt-2">Exemple – Supprime-moi !</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: ['packages'],
  data() {
    return {
      imageErrors: {},
      demoPackages: [
        { id: 1, name: "Séjour à Bali", description: "7 jours tout inclus, plage privée", price: 1299.99, image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600", category: "Plage", currency: "CAD" },
        { id: 2, name: "Maldives Luxe", description: "Villa sur pilotis, dîner romantique", price: 2499.99, image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600", category: "Plage", currency: "USD" },
        { id: 3, name: "Trek au Népal", description: "Ascension Annapurna, guide local", price: 1899.00, image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=600", category: "Aventure", currency: "CAD" },
        { id: 4, name: "Rome Antique", description: "Visite Colisée + Vatican, 4 jours", price: 799.99, image: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=600", category: "Culture", currency: "EUR" }
      ]
    };
  },
  methods: {
    formatPrice(value) {
      return new Intl.NumberFormat('fr-CA', { minimumFractionDigits: 2 }).format(value);
    },
    deleteDemo(id) {
      this.demoPackages = this.demoPackages.filter(d => d.id !== id);
    }
  }
};
</script>

<style scoped>
.truncate-2 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
}
</style>
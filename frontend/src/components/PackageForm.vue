<template>
  <form @submit.prevent="submit" class="card max-w-3xl mx-auto">
    <h2 class="text-2xl font-bold text-blue-900 mb-6">
      {{ editPkg ? 'Modifier Forfait' : 'Nouveau Forfait' }}
    </h2>

    <!-- SÉLECTION DU FORFAIT PRÉ-REMPLI -->
    <select v-model="selectedPackage" @change="fillPackage" class="select mb-4">
      <option value="" disabled>Sélectionner un forfait</option>
      <option v-for="pkg in packageOptions" :key="pkg.name" :value="pkg">
        {{ pkg.name }} – {{ pkg.price }} {{ pkg.currency }}
      </option>
    </select>

    <!-- GRILLE D'IMAGES (clic = sélection) -->
    <div class="mb-6">
      <p class="text-sm font-medium text-gray-700 mb-3">Choisir une image :</p>
      <div class="grid grid-cols-4 gap-2">
        <button
          v-for="(img, i) in imageGallery"
          :key="i"
          @click.prevent="form.image = img"
          class="relative group rounded-lg overflow-hidden border-2 transition"
          :class="form.image === img ? 'border-blue-600 ring-2 ring-blue-600' : 'border-gray-300'"
        >
          <img :src="img" class="w-full h-20 object-cover" />
          <div class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition"></div>
        </button>
      </div>
    </div>

    <!-- CHAMPS -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <input v-model="form.name" placeholder="Nom" required class="input" />
      <input v-model="form.price" type="number" step="0.01" placeholder="Prix" required class="input" />
      <select v-model="form.currency" required class="select">
        <option value="CAD">CAD ($)</option>
        <option value="USD">USD ($)</option>
        <option value="EUR">EUR (Euro)</option>
      </select>
      <select v-model="form.category" required class="select">
        <option disabled value="">Catégorie</option>
        <option>Plage</option>
        <option>Aventure</option>
        <option>Culture</option>
      </select>
      <textarea v-model="form.description" placeholder="Description" required class="textarea md:col-span-2 h-24"></textarea>
    </div>

    <!-- APERÇU IMAGE -->
    <div v-if="form.image" class="mt-4">
      <p class="text-sm font-medium text-gray-700 mb-2">Aperçu :</p>
      <img :src="form.image" class="w-full h-48 object-cover rounded-lg shadow" />
    </div>

    <div class="mt-6 text-right">
      <button type="submit" class="btn btn-primary">
        {{ editPkg ? 'Modifier' : 'Ajouter' }}
      </button>
    </div>
  </form>
</template>

<script>
import axios from 'axios';

export default {
  props: ['editPkg'],
  emits: ['refresh', 'clear-edit'],
  data() {
    return {
      form: {
        name: '', description: '', price: '', image: '', category: '', currency: 'CAD'
      },
      selectedPackage: null,
      packageOptions: [
        { name: "Séjour à Bali", description: "7 jours tout inclus, plage privée", price: 1299.99, image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600", category: "Plage", currency: "CAD" },
        { name: "Maldives Luxe", description: "Villa sur pilotis, dîner romantique", price: 2499.99, image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600", category: "Plage", currency: "USD" },
        { name: "Trek au Népal", description: "Ascension Annapurna, guide local", price: 1899.00, image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=600", category: "Aventure", currency: "CAD" },
        { name: "Rome Antique", description: "Visite Colisée + Vatican, 4 jours", price: 799.99, image: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=600", category: "Culture", currency: "EUR" }
      ],
      imageGallery: [
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600",
        "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600",
        "https://images.unsplash.com/photo-1551632811-561732d1e306?w=600",
        "https://images.unsplash.com/photo-1504280390367-361ea8e7c3db?w=600",
        "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=600",
        "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600",
        "https://images.unsplash.com/photo-1547471080-7a018a5b2406?w=600",
        "https://images.unsplash.com/photo-1506922787-f3a9e2a7a3ab?w=600",
        "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600",
        "https://images.unsplash.com/photo-1476611338391-6f395a0ebc2b?w=600"
      ]
    };
  },
  watch: {
    editPkg(val) {
      if (val) {
        this.form = { ...val, currency: val.currency || 'CAD' };
        this.selectedPackage = null;
      } else {
        this.reset();
      }
    }
  },
  methods: {
    fillPackage() {
      if (this.selectedPackage) {
        this.form = { ...this.selectedPackage };
      }
    },
    async submit() {
      const data = { ...this.form };
      try {
        if (this.editPkg) {
          await axios.put(`http://localhost:3000/api/packages/${this.editPkg.id}`, data);
          this.$emit('clear-edit');
        } else {
          await axios.post('http://localhost:3000/api/packages', data);
        }
        this.reset();
        this.$emit('refresh');
      } catch (error) {
        console.error('Erreur:', error.response?.data || error.message);
      }
    },
    reset() {
      this.form = { name: '', description: '', price: '', image: '', category: '', currency: 'CAD' };
      this.selectedPackage = null;
    }
  }
};
</script>
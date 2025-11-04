<template>
  <div class="min-h-screen bg-gray-50 py-12">
    <div class="container mx-auto px-4">
      <h1 class="text-4xl md:text-5xl font-bold text-center text-blue-900 mb-12">
        À propos de <span class="text-blue-600">Voyages Évasion</span>
      </h1>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
        <!-- Texte -->
        <div>
          <h2 class="text-3xl font-bold text-blue-800 mb-4">Depuis 2015, nous faisons voyager le monde</h2>
          <p class="text-lg text-gray-700 mb-4">
            Fondée par deux passionnés de voyage, <strong>Voyages Évasion</strong> est née d’un rêve : 
            rendre les grandes destinations accessibles à tous.
          </p>
          <p class="text-lg text-gray-700 mb-6">
            Aujourd’hui, nous avons envoyé plus de <strong>12 000 voyageurs</strong> dans 
            <strong>50 pays</strong>, avec des forfaits sur mesure et un service client 24/7.
          </p>
          <ul class="space-y-3 text-gray-700">
            <li class="flex items-center"><span class="text-green-600 mr-2">Check</span> Partenaires locaux certifiés</li>
            <li class="flex items-center"><span class="text-green-600 mr-2">Check</span> Assurance voyage incluse</li>
            <li class="flex items-center"><span class="text-green-600 mr-2">Check</span> Paiement en plusieurs fois</li>
            <li class="flex items-center"><span class="text-green-600 mr-2">Check</span> Écologique & responsable</li>
          </ul>
        </div>

        <!-- Image -->
        <div class="flex justify-center">
          <img 
            src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600" 
            alt="Équipe en voyage" 
            class="rounded-xl shadow-lg w-full max-w-md object-cover"
          />
        </div>
      </div>

      <!-- Équipe -->
      <div class="text-center mb-16">
        <h2 class="text-3xl font-bold text-blue-800 mb-8">Notre équipe</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="bg-white p-6 rounded-xl shadow">
            <div class="w-24 h-24 bg-gray-200 border-2 border-dashed rounded-full mx-auto mb-4"></div>
            <h3 class="font-bold text-lg">Marie Dupont</h3>
            <p class="text-blue-600">Directrice</p>
          </div>
          <div class="bg-white p-6 rounded-xl shadow">
            <div class="w-24 h-24 bg-gray-200 border-2 border-dashed rounded-full mx-auto mb-4"></div>
            <h3 class="font-bold text-lg">Alexandre Chen</h3>
            <p class="text-blue-600">Expert Asie</p>
          </div>
          <div class="bg-white p-6 rounded-xl shadow">
            <div class="w-24 h-24 bg-gray-200 border-2 border-dashed rounded-full mx-auto mb-4"></div>
            <h3 class="font-bold text-lg">Sofia Ramirez</h3>
            <p class="text-blue-600">Spécialiste Amérique</p>
          </div>
        </div>
      </div>

      <!-- Contact -->
      <div class="bg-blue-900 text-white p-10 rounded-2xl text-center">
        <h2 class="text-3xl font-bold mb-4">Prêt à partir ?</h2>
        <p class="text-lg mb-6">Contactez-nous pour un devis gratuit en 24h</p>
        <div class="space-x-4">
          <a href="mailto:contact@voyages-evasion.com" class="bg-white text-blue-900 px-6 py-3 rounded-full font-semibold hover:bg-gray-100">
            Email
          </a>
          <a href="tel:+15145551234" class="border-2 border-white px-6 py-3 rounded-full font-semibold hover:bg-white hover:text-blue-900">
            Phone
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AboutView'
};
</script>
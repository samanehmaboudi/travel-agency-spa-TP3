<template>
  <div>
    <h1 class="text-3xl font-bold text-center mb-8 text-blue-800">Gestion des Forfaits</h1>
    <PackageForm @refresh="loadPackages" :edit-pkg="editPkg" @clear-edit="editPkg = null" />
    <PackageList :packages="packages" @edit="editPkg = $event" @delete="deletePkg" />
  </div>
</template>

<script>
import PackageForm from '@/components/PackageForm.vue';
import PackageList from '@/components/PackageList.vue';
import axios from 'axios';

export default {
  components: { PackageForm, PackageList },
  data() {
    return {
      packages: [],
      editPkg: null
    };
  },
  mounted() {
    this.loadPackages();
  },
  methods: {
    async loadPackages() {
      const res = await axios.get('http://localhost:3000/api/packages');
      this.packages = res.data;
    },
    deletePkg(id) {
      if (confirm('Supprimer ce forfait ?')) {
        axios.delete(`http://localhost:3000/api/packages/${id}`).then(() => {
          this.loadPackages();
        });
      }
    }
  }
};
</script>
<style scoped>
.filter-card,
.content-card {
  filter: drop-shadow(0 0 0.1234rem #699C77);
  padding: 1em;
  background-color: white;
  border-radius: 10px;
}

.p-tablist {
  background-color: #f5faf7 !important;
}

.p-tab {
  border-radius: 0;
  background-color: #f5faf7 !important;
}

.p-tabpanels {
  background: none;
  padding: 0.875rem 0;
}
</style>

<script setup>

import { useAppStore } from '@/stores/app.js'
import { useRegistrationStore } from '../stores/registrationStore.js';

import RegistrationTabList from './RegistrationTabList.vue';
import RegistrationTabAddEdit from './RegistrationTabAddEdit.vue';

const appStore = useAppStore()
appStore.setTopbar('Daftar Pasien');

const registrationStore = useRegistrationStore()

function tabList() {
  registrationStore.setActiveTab('tabList');
  registrationStore.setShowPendaftaran(false);
}

</script>

<template>
  <div class="min-h-screen p-5 pt-14">
    <Tabs v-model:value="registrationStore.activeTab">
      <TabList>
        <Tab value="tabList" @click="tabList">List</Tab>
        <Tab :hidden="!registrationStore.showPendaftaran" value="tabAddEdit">Pendaftaran</Tab>
      </TabList>

      <TabPanels>
        <TabPanel value="tabList">
          <RegistrationTabList />
        </TabPanel>
        <TabPanel value="tabAddEdit">
          <RegistrationTabAddEdit />
        </TabPanel>
      </TabPanels>
    </Tabs>

  </div>


</template>

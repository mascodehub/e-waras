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

<template>
  <div class="min-h-screen p-5 pt-14">
    <Tabs v-model:value="activeTab">
      <TabList>
        <Tab value="tabList" @click="tabList">List</Tab>
        <Tab :hidden="!showPendaftaran" value="tabAddEdit">Pendaftaran</Tab>
      </TabList>

      <TabPanels>
        <TabPanel value="tabList">
          <RegistrationTabList @btnPendaftaran="isShowPendaftaran" />
        </TabPanel>
        <TabPanel value="tabAddEdit">
          <RegistrationTabAddEdit @btnPendaftaran="isShowPendaftaran" />
        </TabPanel>
      </TabPanels>
    </Tabs>

  </div>


</template>

<script setup>
import { ref, reactive } from 'vue';

import RegistrationTabList from './RegistrationTabList.vue';
import RegistrationTabAddEdit from './RegistrationTabAddEdit.vue';

const showPendaftaran = ref('')
const activeTab = ref('tabList');

function isShowPendaftaran(data) {
  showPendaftaran.value = data;
  activeTab.value = data ? 'tabAddEdit' : 'tabList';
}

function tabList() {
  showPendaftaran.value = false;
}
</script>

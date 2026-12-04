<style scoped>
.filter-card,
.content-card {
   filter: drop-shadow(0 0 0.1234rem #699C77);
   padding: 1em;
   background-color: white;
   border-radius: 10px;
}
</style>

<template>
   <div class="filter-card mt-1 mb-4">
      <div class="grid grid-cols-[40%] w-full gap-y-3 m-2">
         <div class="grid grid-cols-[20%_75%] items-center">
            <label class="label">
               Nama / NIK
            </label>
            <InputText class="w-full text-xs" id="on_label" v-model="findTextName" autocomplete="off" size="small"
               placeholder="Masukkan Nama atau NIK" />
         </div>

         <div class="grid grid-cols-[20%_75%] items-center">
            <label class="label">
               Status
            </label>
            <Select class="w-full text-xs" v-model="selectedLanguage" :options="languages" optionLabel="label"
               optionValue="value" placeholder="Semua Status" showClear size="small" />
         </div>

         <div class="grid grid-cols-[20%_75%] items-center">
            <label class="label">
               Periode
            </label>
            <div class="date-filter flex items-center">
               <DatePicker class="text-xs" v-model="findStartDate" showIcon fluid iconDisplay="input"
                  inputId="startDate" dateFormat="dd/mm/yy" size="small" />
               <span class="pl-4 pr-4">-</span>
               <DatePicker class="text-xs" v-model="findEndDate" showIcon fluid iconDisplay="input" inputId="endDate"
                  dateFormat="dd/mm/yy" size="small" />
            </div>
         </div>

         <div class="grid grid-cols-[20%_75%] items-center">
            <div class="col-start-2">
               <Button severity="info" size="small">
                  <i class="fa fa-search text-xs"></i>
                  <span class="text-xs">Cari</span>
               </Button>
               <Button severity="primary" size="small" class="ml-1" @click="btnPendaftaran">
                  <i class="fa fa-plus text-xs"></i>
                  <span class="text-xs">Pasien</span>
               </Button>
            </div>
         </div>
      </div>
   </div>

   <div class="content-card flex-1 overflow-auto">
      <DataTable class="m-2" :value="customers" size="small" paginator :rows="10" stripedRows
         tableStyle="min-width: 50rem">
         <Column field="id" header="No">
            <template #body="{ data }">
               <span class="font-medium">{{ data.id + 1 }}</span>
            </template>
         </Column>
         <Column field="name" header="Name">
            <template #body="{ data }">
               <span class="font-medium">{{ data.name }}</span>
            </template>
         </Column>
         <Column header="Country">
            <template #body="{ data }">
               <div class="flex items-center gap-2">
                  <img alt="flag" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png"
                     :class="`flag flag-${data.country.code}`" style="width: 20px" />
                  <span>{{ data.country.name }}</span>
               </div>
            </template>
         </Column>
         <Column header="Representative">
            <template #body="{ data }">
               <div class="flex items-center gap-2">
                  <Avatar :image="`https://primefaces.org/cdn/primevue/images/avatar/${data.representative.image}`"
                     shape="circle" />
                  <span class="text-sm">{{ data.representative.name }}</span>
               </div>
            </template>
         </Column>
         <Column field="status" header="Status">
            <template #body="{ data }">
               <Tag :value="data.status" :severity="getSeverity(data.status)" />
            </template>
         </Column>
         <Column field="balance" header="Balance">
            <template #body="{ data }">
               <span class="font-semibold">{{ formatCurrency(data.balance) }}</span>
            </template>
         </Column>
      </DataTable>
   </div>

</template>

<script setup>
import { onMounted } from 'vue'
import { ref } from 'vue';

import { CustomerService } from '../../../services/dataCustomer';
import { useRegistrationStore } from '../stores/registrationStore';

const registrationStore = useRegistrationStore()

const selectedLanguage = ref(null);
let findTextName = ref('');
let findStartDate = ref('');
let findEndDate = ref('');

const customers = ref();

const now = new Date();
const sevenDaysAgo = new Date(now);
sevenDaysAgo.setDate(now.getDate() - 7);

findStartDate = ref(sevenDaysAgo);
findEndDate = ref(now);

const languages = ref([
   { label: 'English', value: 'en' },
   { label: 'Deutsch', value: 'de' },
   { label: 'Español', value: 'es' },
   { label: 'Français', value: 'fr' },
   { label: 'Italiano', value: 'it' },
   { label: 'Türkçe', value: 'tr' },
   { label: '日本語', value: 'ja' },
   { label: '中文', value: 'zh' }
]);

const getSeverity = (status) => {
   switch (status) {
      case 'qualified':
         return 'success';
      case 'unqualified':
         return 'danger';
      case 'negotiation':
         return 'warn';
      case 'new':
         return 'info';
      case 'renewal':
         return 'secondary';
      case 'proposal':
         return 'info';
      default:
         return 'secondary';
   }
};

const formatCurrency = (value) => {
   return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
};

onMounted(() => {
   CustomerService.getCustomersLarge().then((data) => {
      customers.value = data.map((item, idx) => ({
         ...item,
         id: idx
      }));
   });
});

function btnPendaftaran() {
   registrationStore.errors = {};
   registrationStore.setShowPendaftaran(true);
   registrationStore.setActiveTab('tabAddEdit');
}

</script>
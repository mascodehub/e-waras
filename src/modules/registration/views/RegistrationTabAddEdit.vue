<style scoped>
.container-fluid {
   filter: drop-shadow(0 0 0.1234rem #699C77);
   padding: 1em;
   background-color: white;
   border-radius: 10px;
}
</style>

<template>
   <div class="container-fluid mt-1">
      <h1 class="mb-5" style="font-size: 18pt;font-weight: bold;">Detail Pasien</h1>
      <div class="register-card mb-4 grid md:grid-cols-[45%_45%] grid-cols-[100%] justify-between">
         <div class="w-full md:p-2 p-2 pb-0">
            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  NIK
               </label>
               <InputText class="w-full text-xs" id="on_label" v-model="findTextName" autocomplete="off" size="small"
                  placeholder="Masukkan NIK" />
            </div>

            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Nama
               </label>
               <InputText class="w-full text-xs" id="on_label" v-model="findTextName" autocomplete="off" size="small"
                  placeholder="Masukkan Nama" />
            </div>

            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Jenis Kelamin
               </label>
               <Select class="w-full text-xs" v-model="selectedLanguage" :options="languages" optionLabel="label"
                  optionValue="value" placeholder="Pilih Jenis Kelamin" showClear size="small" />
            </div>

            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Tempat Lahir
               </label>
               <Select class="w-full text-xs" v-model="selectedLanguage" :options="languages" optionLabel="label"
                  optionValue="value" placeholder="Pilih Tempat Lahir" showClear size="small" />
            </div>

            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Tanggal Lahir
               </label>

               <DatePicker class="text-xs" v-model="findEndDate" showIcon fluid iconDisplay="input" inputId="endDate"
                  dateFormat="dd/mm/yy" size="small" />
            </div>

         </div>

         <div class="w-full md:p-2 p-2 pt-0">
            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Golongan Darah
               </label>
               <Select class="w-full text-xs" v-model="selectedBlood" :options="blood" optionLabel="label"
                  optionValue="value" placeholder="Pilih Golongan Darah" size="small" />
            </div>

            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Pekerjaan
               </label>
               <InputText class="w-full text-xs" id="on_label" v-model="findTextName" autocomplete="off" size="small"
                  placeholder="Masukkan Pekerjaan" />
            </div>

            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  No HP
               </label>
               <InputText class="w-full text-xs" id="on_label" v-model="findTextName" autocomplete="off" size="small"
                  placeholder="Masukkan No HP" />
            </div>
            <div class="grid grid-cols-[20%_80%] mb-5">
               <label class="label mt-1">
                  Alamat
               </label>
               <Textarea v-model="findTextName" rows="3" cols="30" fluid placeholder="Masukkan Alamat" size="small" />
            </div>
         </div>
      </div>

      <Divider />

      <h1 class="mb-5" style="font-size: 18pt;font-weight: bold;">Kontak Darurat</h1>

      <Button severity="info" size="small" @click="visibleEmergencyModal = true">
         <i class="fa fa-plus text-xs"></i>
         <span class="text-xs">Tambah Kontak Darurat</span>
      </Button>

      <Dialog v-model:visible="visibleEmergencyModal" :draggable="false" draggable modal header="Kontak Darurat"
         :style="{ width: '24rem' }">
         <div class="flex flex-col gap-4">
            <div class="flex flex-col gap-1.5">
               <label for="name">Nama</label>
               <InputText id="name" v-model="mdlName" size="small"  autoFocus />
            </div>
            <div class="flex flex-col gap-1.5">
               <label for="email">Hubungan</label>
               <InputText id="email" v-model="mdlRelation" size="small"  />
            </div>
            <div class="flex flex-col gap-1.5">
               <label for="email">No HP</label>
               <InputText id="email" v-model="mdlPhone" size="small"  />
            </div>
            <div class="flex flex-col gap-1.5">
               <label for="email">Alamat</label>
               <Select class="w-full text-xs" v-model="selectedLanguage" :options="languages" optionLabel="label"
                  optionValue="value" placeholder="Pilih Tempat Lahir" showClear size="small" />
            </div>
         </div>
         <template #footer>
            <Button severity="secondary" variant="outlined" size="small"
               @click="visibleEmergencyModal = false">
               <span class="text-xs">Cancel</span>
            </Button>
            <Button size="small" @click="visibleEmergencyModal = false">
               <span class="text-xs">Save</span>
            </Button>
         </template>
      </Dialog>

      <DataTable :value="[]" tableStyle="min-width: 50rem" stripedRows>
         <Column field="no" header="No"></Column>
         <Column field="name" header="Nama"></Column>
         <Column field="relation" header="Hubungan"></Column>
         <Column field="phone" header="No HP"></Column>
         <Column field="address" header="Alamat"></Column>
         <Column field="id" header="#"></Column>
         <template #empty>
            <div class="flex flex-col items-center justify-center gap-3 text-center">
               <div>
                  <p class="m-0 font-semibold text-surface-900 dark:text-surface-0">Belum ada kontak darurat</p>
               </div>
            </div>
         </template>
      </DataTable>

      <div class="text-center mt-5">
         <Button severity="primary" size="small" @click="btnPendaftaran">
            <i class="fa fa-save text-xs"></i>
            <span class="text-xs">Submit</span>
         </Button>
      </div>
   </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { ref } from 'vue';

import { CustomerService } from '../../../services/dataCustomer';

const selectedLanguage = ref(null);
const selectedBlood = ref(null);
const visibleEmergencyModal = ref(false);

const mdlName = ref('');
const mdlRelation = ref('');
const mdlPhone = ref('');
const mdlAddress = ref('');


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

const blood = ref([
   { label: 'A+', value: 'A+' },
   { label: 'A-', value: 'A-' },
   { label: 'B+', value: 'B+' },
   { label: 'B-', value: 'B-' },
   { label: 'AB+', value: 'AB+' },
   { label: 'AB-', value: 'AB-' },
   { label: 'O+', value: 'O+' },
   { label: 'O-', value: 'O-' },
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

const emit = defineEmits(['btnPendaftaran'])

function btnPendaftaran() {
   emit('btnPendaftaran', true)
}

</script>
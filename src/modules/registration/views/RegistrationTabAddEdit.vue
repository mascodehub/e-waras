<style scoped>
.container-fluid {
   filter: drop-shadow(0 0 0.1234rem #699C77);
   padding: 1em;
   background-color: white;
   border-radius: 10px;
}
</style>

<template>
   <div class="container-fluid mt-1 min-h-[calc(100vh-150px)] overflow-auto">
      <h1 class="mb-5" style="font-size: 18pt;font-weight: bold;">Detail Pasien</h1>
      <div class="register-card mb-4 grid md:grid-cols-[45%_45%] grid-cols-[100%] justify-between">
         <div class="w-full md:p-2 p-2 pb-0">
            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  NIK
               </label>
               <div class="grid grid-cols-[auto_25%] items-center gap-2 ">
                  <InputText class="w-full text-xs" id="on_label" v-model="inNIK" autocomplete="off" size="small"
                     placeholder="Masukkan NIK" />

                  <Button severity="contrast" size="small" @click="findPatient">
                     <i class="fa fa-search text-xs"></i>
                     <span class="text-xs">Cari</span>
                  </Button>
               </div>
            </div>

            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Nama
               </label>
               <InputText class="w-full text-xs" id="on_label" :disabled="!newPatient" v-model="inName"
                  autocomplete="off" size="small" placeholder="Masukkan Nama" />
            </div>

            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Jenis Kelamin
               </label>
               <Select class="w-full text-xs" v-model="inGender" :disabled="!newPatient" :options="gender"
                  optionLabel="label" optionValue="value" placeholder="Pilih Jenis Kelamin" size="small" />
            </div>

            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Tempat Lahir
               </label>
               <Select class="w-full text-xs" v-model="inBirthPlace" :disabled="!newPatient" :options="languages"
                  optionLabel="label" optionValue="value" placeholder="Pilih Tempat Lahir" showClear size="small" />
            </div>

            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Tanggal Lahir
               </label>

               <DatePicker class="text-xs" v-model="inBirthDate" :disabled="!newPatient" showIcon fluid
                  iconDisplay="input" inputId="endDate" dateFormat="dd/mm/yy" placeholder="Pilih Tanggal Lahir" size="small" />
            </div>

            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Golongan Darah
               </label>
               <Select class="w-full text-xs" v-model="inBlood" :disabled="!newPatient" :options="blood"
                  optionLabel="label" optionValue="value" placeholder="Pilih Golongan Darah" size="small" />
            </div>

            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Pekerjaan
               </label>
               <InputText class="w-full text-xs" id="on_label" v-model="inJob" :disabled="!newPatient"
                  autocomplete="off" size="small" placeholder="Masukkan Pekerjaan" />
            </div>

            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  No HP
               </label>
               <InputText class="w-full text-xs" id="on_label" v-model="inPhone" :disabled="!newPatient"
                  autocomplete="off" size="small" placeholder="Masukkan No HP" />
            </div>

         </div>

         <div class="w-full md:p-2 p-2 pt-0">
            
            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Kode Pos
               </label>
               <InputText class="w-full text-xs" id="on_label" v-model="inPhone" :disabled="!newPatient"
                  autocomplete="off" size="small" placeholder="Masukkan Kode Pos" />
            </div>
            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Provinsi
               </label>
               <Select class="w-full text-xs" v-model="inBlood" :disabled="!newPatient" :options="blood"
                  optionLabel="label" optionValue="value" placeholder="Pilih Provinsi" size="small" />
            </div>
            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Kabupaten / Kota
               </label>
               <Select class="w-full text-xs" v-model="inBlood" :disabled="!newPatient" :options="blood"
                  optionLabel="label" optionValue="value" placeholder="Pilih Kabupaten / Kota" size="small" />
            </div>
            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Kecamatan
               </label>
               <Select class="w-full text-xs" v-model="inBlood" :disabled="!newPatient" :options="blood"
                  optionLabel="label" optionValue="value" placeholder="Pilih Kecamatan" size="small" />
            </div>
            <div class="grid grid-cols-[20%_80%] mb-5 items-center">
               <label class="label">
                  Desa / Kelurahan
               </label>
               <Select class="w-full text-xs" v-model="inBlood" :disabled="!newPatient" :options="blood"
                  optionLabel="label" optionValue="value" placeholder="Pilih Desa / Kelurahan" size="small" />
            </div>
            <div class="grid grid-cols-[20%_80%] mb-5">
               <label class="label mt-1">
                  Alamat
               </label>
               <Textarea v-model="inAddress" :disabled="!newPatient" rows="3" cols="30" fluid
                  placeholder="Masukkan Alamat" size="small" />
            </div>
         </div>
      </div>

      <Divider />

      <h1 class="mb-5" style="font-size: 18pt;font-weight: bold;">Kontak Darurat</h1>

      <Button severity="info" size="small" @click="visibleEmergencyModal = true; resetFormEmergency();" class="mb-2">
         <i class="fa fa-plus text-xs"></i>
         <span class="text-xs">Tambah Kontak Darurat</span>
      </Button>



      <DataTable :value="dataEmergency" tableStyle="min-width: 50rem" stripedRows>
         <Column header="No" headerStyle="width: 1rem;">
            <template #body="{ index }">
               <div class="text-center">
                  {{ index + 1 }}
               </div>
            </template>
         </Column>
         <Column field="name" header="Nama" headerStyle="width: 10rem;" />
         <Column field="relation" header="Hubungan" headerStyle="width: 10rem;" />
         <Column field="phone" header="No HP" headerStyle="width: 10rem;" />
         <Column field="address" header="Alamat" headerStyle="width: 50rem;" />
         <Column headerStyle="width: 10rem;">
            <template #header>
               <div class="w-full text-center font-bold">
                  #
               </div>
            </template>
            <template #body="{ data }">
               <div class="span text-center space-x-0 xl:space-x-1">
                  <Button severity="info" size="small" @click="editEmergency(data)">
                     <i class="fa fa-pencil text-xs"></i>
                  </Button>
                  <Button severity="danger" size="small" @click="deleteEmergency(data)">
                     <i class="fa fa-trash text-xs"></i>
                  </Button>
               </div>
            </template>
         </Column>
         <template #empty>
            <div class="flex flex-col items-center justify-center gap-3 text-center">
               <div>
                  <p class="m-0 font-semibold text-surface-900 dark:text-surface-0">Belum ada kontak darurat</p>
               </div>
            </div>
         </template>
      </DataTable>

      <div class="text-center mt-5 flex gap-2 justify-center">
         <Button severity="secondary" size="small" @click="btnPendaftaran">
            <i class="fa fa-times text-xs"></i>
            <span class="text-xs">Batal</span>
         </Button>
         <Button severity="primary" size="small" @click="btnPendaftaran">
            <i class="fa fa-save text-xs"></i>
            <span class="text-xs">Simpan</span>
         </Button>
      </div>

      <!-- Component -->
      <Dialog v-model:visible="visibleEmergencyModal" :draggable="false" :position="'top'" modal header="Kontak Darurat"
         :style="{ width: '50rem' }">
         <div class="flex flex-col gap-4">
            <div class="flex flex-col gap-1.5">
               <label for="name">Nama</label>
               <InputText id="name" v-model="mdlEmergency.name" placeholder="Masukkan Nama" size="small" autoFocus
                  autocomplete="off" :invalid="!!errors.name" />
               <small v-if="errors.name" class="text-red-500">
                  {{ errors.name }}
               </small>
            </div>
            <div class="flex flex-col gap-1.5">
               <label for="email">Hubungan</label>
               <Select class="w-full text-xs" v-model="mdlEmergency.relation" :options="languages" optionLabel="label"
                  optionValue="value" placeholder="Pilih Hubungan" showClear size="small"
                  :invalid="!!errors.relation" />
               <small v-if="errors.relation" class="text-red-500">
                  {{ errors.relation }}
               </small>
            </div>
            <div class="flex flex-col gap-1.5">
               <label for="email">No HP</label>
               <InputText v-model="mdlEmergency.phone" maxlength="15" inputmode="numeric" placeholder="Masukkan No HP"
                  size="small" autocomplete="off" @keydown="onlyNumber" :invalid="!!errors.phone" />
               <small v-if="errors.phone" class="text-red-500">
                  {{ errors.phone }}
               </small>
            </div>
            <div class="flex flex-col gap-1.5">
               <label for="email">Alamat</label>
               <Textarea v-model="mdlEmergency.address" rows="3" cols="30" fluid placeholder="Masukkan Alamat"
                  size="small" :invalid="!!errors.address" />
               <small v-if="errors.address" class="text-red-500">
                  {{ errors.address }}
               </small>
            </div>
         </div>
         <template #footer>
            <Button severity="secondary" variant="outlined" size="small" @click="visibleEmergencyModal = false">
               <span class="text-xs">Cancel</span>
            </Button>
            <Button size="small" @click="saveEmergency">
               <span class="text-xs">Save</span>
            </Button>
         </template>
      </Dialog>

      <ConfirmDialog group="templating">
         <template #message="{ message, icon }">
            <div class="flex flex-col items-center w-full gap-4 border-surface-200 dark:border-surface-700">
               <p class="text-sm" style="text-decoration: none;">{{ message.message }}</p>
            </div>
         </template>
         <template #rejecticon>
            <i class="fa fa-times text-xs"></i>
         </template>
         <template #accepticon>
            <i class="fa fa-check text-xs"></i>
         </template>
      </ConfirmDialog>
   </div>
</template>

<script setup>
import { ref, reactive } from 'vue';

const visibleEmergencyModal = ref(false);

const inNIK = ref('');
const inName = ref('');
const inGender = ref('');
const inBirthPlace = ref('');
const inBirthDate = ref('');
const inBlood = ref('');
const inJob = ref('');
const inPhone = ref('');
const inAddress = ref('');

const newPatient = ref(false);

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

const gender = ref([
   {
      label: 'Pria',
      value: 'P'
   },
   {
      label: 'Wanita',
      value: 'W'
   }
])

const dataEmergency = reactive([]);

const mdlEmergency = reactive({
   id: '',
   name: '',
   relation: '',
   phone: '',
   address: ''
});

const errors = ref({});

function resetFormEmergency() {
   mdlEmergency.name = '';
   mdlEmergency.relation = '';
   mdlEmergency.phone = '';
   mdlEmergency.address = '';
}

function editEmergency(data) {
   mdlEmergency.name = data.name;
   mdlEmergency.relation = data.relation;
   mdlEmergency.phone = data.phone;
   mdlEmergency.address = data.address;

   visibleEmergencyModal.value = true
}

function deleteEmergency(data) {
   dataEmergency.splice(data.id, 1);
}

function saveEmergency() {
   errors.value = {};

   if (!mdlEmergency.name.trim()) {
      errors.value.name = 'Nama wajib diisi';
   }

   if (!mdlEmergency.relation.trim()) {
      errors.value.relation = 'Hubungan wajib dipilih';
   }

   if (!mdlEmergency.phone.trim()) {
      errors.value.phone = 'No. HP wajib diisi';
   }

   if (!mdlEmergency.address.trim()) {
      errors.value.address = 'Alamat wajib diisi';
   }

   if (Object.keys(errors.value).length > 0) {
      return;
   }

   dataEmergency.push({
      id: dataEmergency.length,
      name: mdlEmergency.name,
      relation: mdlEmergency.relation,
      phone: mdlEmergency.phone,
      address: mdlEmergency.address
   })

   resetFormEmergency();

   visibleEmergencyModal.value = false;
}

import { useConfirm } from "primevue/useconfirm";

const confirm = useConfirm();

const findPatient = () => {
   confirm.require({
      group: 'templating',
      header: 'Rekam Medis Tidak Ditemukan',
      message: 'Proses sebagai pasien baru ?',
      rejectProps: {
         label: 'Tidak',
         outlined: true,
         size: 'small'
      },
      acceptProps: {
         label: 'Ya',
         size: 'small'
      },
      accept: () => {
         newPatient.value = !newPatient.value
      },
   });
};

const emit = defineEmits(['btnPendaftaran'])

function btnPendaftaran() {
   emit('btnPendaftaran', true)
}

const onlyNumber = (event) => {
   if (!/^\d$/.test(event.key)) {
      event.preventDefault();
   }
};

</script>
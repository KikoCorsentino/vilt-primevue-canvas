<script setup>
import { ref, onMounted } from 'vue';
import { Head } from '@inertiajs/vue3';
import AppLayout from '@/Layouts/AppLayout.vue';
import InputLabel from '@/Components/InputLabel.vue';

// PrimeVue Components
import Button from 'primevue/button';
import InputText from 'primevue/inputtext';
import InputNumber from 'primevue/inputnumber';
import Textarea from 'primevue/textarea';
import Checkbox from 'primevue/checkbox';
import RadioButton from 'primevue/radiobutton';
import Dropdown from 'primevue/dropdown';
import Calendar from 'primevue/calendar';
import DataTable from 'primevue/datatable';
import Column from 'primevue/column';
import Card from 'primevue/card';
import Dialog from 'primevue/dialog';
import Toast from 'primevue/toast';
import Badge from 'primevue/badge';
import Chip from 'primevue/chip';
import ProgressBar from 'primevue/progressbar';
import TabView from 'primevue/tabview';
import TabPanel from 'primevue/tabpanel';
import Accordion from 'primevue/accordion';
import AccordionTab from 'primevue/accordiontab';
import Panel from 'primevue/panel';
import Message from 'primevue/message';
import { useToast } from 'primevue/usetoast';

const toast = useToast();

// Form data
const textValue = ref('');
const numberValue = ref(null);
const textareaValue = ref('');
const checkboxValue = ref(false);
const radioValue = ref('option1');
const selectedCity = ref(null);
const dateValue = ref(null);

// Dropdown options
const cities = [
    { name: 'New York', code: 'NY' },
    { name: 'Rome', code: 'RM' },
    { name: 'London', code: 'LDN' },
    { name: 'Istanbul', code: 'IST' },
    { name: 'Paris', code: 'PRS' },
];

// Dialog
const visible = ref(false);

// Progress
const progressValue = ref(0);

// DataTable
const products = ref([
    { id: 1, name: 'Product 1', category: 'Electronics', price: 299.99, stock: 10 },
    { id: 2, name: 'Product 2', category: 'Clothing', price: 49.99, stock: 25 },
    { id: 3, name: 'Product 3', category: 'Books', price: 19.99, stock: 100 },
    { id: 4, name: 'Product 4', category: 'Electronics', price: 599.99, stock: 5 },
    { id: 5, name: 'Product 5', category: 'Clothing', price: 79.99, stock: 15 },
]);

// Toast functions
const showSuccess = () => {
    toast.add({ severity: 'success', summary: 'Success', detail: 'Operation completed successfully!', life: 3000 });
};

const showError = () => {
    toast.add({ severity: 'error', summary: 'Error', detail: 'Something went wrong!', life: 3000 });
};

const showInfo = () => {
    toast.add({ severity: 'info', summary: 'Info', detail: 'Here is some information.', life: 3000 });
};

const showWarn = () => {
    toast.add({ severity: 'warn', summary: 'Warning', detail: 'Please review your input.', life: 3000 });
};

// Progress simulation
onMounted(() => {
    const interval = setInterval(() => {
        progressValue.value += 10;
        if (progressValue.value >= 100) {
            progressValue.value = 0;
        }
    }, 500);
});
</script>

<template>
    <AppLayout>
        <Head title="PrimeVue Demo" />

        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div class="mb-8">
                <h1 class="text-3xl font-bold text-text-primary mb-2">PrimeVue Component Demo</h1>
                <p class="text-text-muted">Explore various PrimeVue components with Tailwind CSS integration</p>
            </div>

            <div class="space-y-8">
                <!-- Buttons Section -->
                <Card>
                    <template #title>Buttons</template>
                    <template #content>
                        <div class="flex flex-wrap gap-3">
                            <Button label="Primary" />
                            <Button label="Secondary" severity="secondary" />
                            <Button label="Success" severity="success" />
                            <Button label="Info" severity="info" />
                            <Button label="Warning" severity="warning" />
                            <Button label="Danger" severity="danger" />
                            <Button label="Help" severity="help" />
                        </div>
                        <div class="flex flex-wrap gap-3 mt-4">
                            <Button label="Outlined" outlined />
                            <Button label="Text" text />
                            <Button label="Rounded" rounded />
                            <Button label="Disabled" disabled />
                        </div>
                        <div class="flex flex-wrap gap-3 mt-4">
                            <Button label="Small" size="small" />
                            <Button label="Normal" />
                            <Button label="Large" size="large" />
                        </div>
                    </template>
                </Card>

                <!-- Form Inputs Section -->
                <Card>
                    <template #title>Form Inputs</template>
                    <template #content>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <InputLabel for="text-input" value="Text Input" />
                                <InputText id="text-input" v-model="textValue" placeholder="Enter text" class="w-full" />
                                <p class="text-xs text-text-muted mt-1">Value: {{ textValue }}</p>
                            </div>

                            <div>
                                <InputLabel for="number-input" value="Number Input" />
                                <InputNumber
                                    id="number-input"
                                    v-model="numberValue"
                                    placeholder="Enter number"
                                    class="w-full"
                                />
                                <p class="text-xs text-text-muted mt-1">Value: {{ numberValue }}</p>
                            </div>

                            <div>
                                <InputLabel for="textarea" value="Textarea" />
                                <Textarea
                                    id="textarea"
                                    v-model="textareaValue"
                                    placeholder="Enter multiline text"
                                    rows="4"
                                    class="w-full"
                                />
                            </div>

                            <div>
                                <InputLabel for="dropdown" value="Dropdown" />
                                <Dropdown
                                    id="dropdown"
                                    v-model="selectedCity"
                                    :options="cities"
                                    optionLabel="name"
                                    placeholder="Select a City"
                                    class="w-full"
                                />
                                <p class="text-xs text-text-muted mt-1">
                                    Selected: {{ selectedCity ? selectedCity.name : 'None' }}
                                </p>
                            </div>

                            <div>
                                <InputLabel for="calendar" value="Calendar" />
                                <Calendar id="calendar" v-model="dateValue" class="w-full" />
                                <p class="text-xs text-text-muted mt-1">
                                    Selected: {{ dateValue ? dateValue.toLocaleDateString() : 'None' }}
                                </p>
                            </div>
                        </div>
                    </template>
                </Card>

                <!-- Checkboxes and Radio Buttons -->
                <Card>
                    <template #title>Checkboxes & Radio Buttons</template>
                    <template #content>
                        <div class="space-y-4">
                            <div class="flex items-center gap-2">
                                <Checkbox v-model="checkboxValue" inputId="checkbox" binary />
                                <label for="checkbox" class="text-text-primary">Accept terms and conditions</label>
                            </div>
                            <p class="text-xs text-text-muted">Checked: {{ checkboxValue }}</p>

                            <div class="space-y-2">
                                <label class="block text-sm font-medium text-text-primary mb-2">Radio Buttons</label>
                                <div class="flex items-center gap-2">
                                    <RadioButton v-model="radioValue" inputId="radio1" value="option1" />
                                    <label for="radio1" class="text-text-primary">Option 1</label>
                                </div>
                                <div class="flex items-center gap-2">
                                    <RadioButton v-model="radioValue" inputId="radio2" value="option2" />
                                    <label for="radio2" class="text-text-primary">Option 2</label>
                                </div>
                                <div class="flex items-center gap-2">
                                    <RadioButton v-model="radioValue" inputId="radio3" value="option3" />
                                    <label for="radio3" class="text-text-primary">Option 3</label>
                                </div>
                                <p class="text-xs text-text-muted">Selected: {{ radioValue }}</p>
                            </div>
                        </div>
                    </template>
                </Card>

                <!-- Badges and Chips -->
                <Card>
                    <template #title>Badges & Chips</template>
                    <template #content>
                        <div class="flex flex-wrap gap-3 items-center">
                            <Badge value="2" />
                            <Badge value="8" severity="success" />
                            <Badge value="4" severity="info" />
                            <Badge value="12" severity="warning" />
                            <Badge value="3" severity="danger" />

                            <Chip label="Primary" />
                            <Chip label="Removable" removable />
                        </div>
                    </template>
                </Card>

                <!-- Messages -->
                <Card>
                    <template #title>Messages</template>
                    <template #content>
                        <div class="space-y-3">
                            <Message severity="success" :closable="false">Success message content</Message>
                            <Message severity="info" :closable="false">Info message content</Message>
                            <Message severity="warn" :closable="false">Warning message content</Message>
                            <Message severity="error" :closable="false">Error message content</Message>
                        </div>
                    </template>
                </Card>

                <!-- Progress Bar -->
                <Card>
                    <template #title>Progress Bar</template>
                    <template #content>
                        <div class="space-y-4">
                            <div>
                                <InputLabel value="Progress" />
                                <p class="text-sm text-text-muted mb-2">{{ progressValue }}%</p>
                                <ProgressBar :value="progressValue" />
                            </div>
                            <div>
                                <InputLabel value="Indeterminate" />
                                <ProgressBar mode="indeterminate" style="height: 6px" />
                            </div>
                        </div>
                    </template>
                </Card>

                <!-- DataTable -->
                <Card>
                    <template #title>DataTable</template>
                    <template #content>
                        <DataTable :value="products" tableStyle="min-width: 50rem">
                            <Column field="id" header="ID" sortable />
                            <Column field="name" header="Name" sortable />
                            <Column field="category" header="Category" sortable />
                            <Column field="price" header="Price" sortable>
                                <template #body="slotProps">
                                    ${{ slotProps.data.price.toFixed(2) }}
                                </template>
                            </Column>
                            <Column field="stock" header="Stock" sortable>
                                <template #body="slotProps">
                                    <Badge
                                        :value="slotProps.data.stock"
                                        :severity="slotProps.data.stock > 20 ? 'success' : 'warning'"
                                    />
                                </template>
                            </Column>
                        </DataTable>
                    </template>
                </Card>

                <!-- Tabs -->
                <Card>
                    <template #title>TabView</template>
                    <template #content>
                        <TabView>
                            <TabPanel header="Tab 1">
                                <p class="text-text-primary">Content for Tab 1</p>
                            </TabPanel>
                            <TabPanel header="Tab 2">
                                <p class="text-text-primary">Content for Tab 2</p>
                            </TabPanel>
                            <TabPanel header="Tab 3">
                                <p class="text-text-primary">Content for Tab 3</p>
                            </TabPanel>
                        </TabView>
                    </template>
                </Card>

                <!-- Accordion -->
                <Card>
                    <template #title>Accordion</template>
                    <template #content>
                        <Accordion>
                            <AccordionTab header="Header I">
                                <p class="text-text-primary">
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                                    incididunt ut labore et dolore magna aliqua.
                                </p>
                            </AccordionTab>
                            <AccordionTab header="Header II">
                                <p class="text-text-primary">
                                    Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
                                    ea commodo consequat.
                                </p>
                            </AccordionTab>
                            <AccordionTab header="Header III">
                                <p class="text-text-primary">
                                    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat
                                    nulla pariatur.
                                </p>
                            </AccordionTab>
                        </Accordion>
                    </template>
                </Card>

                <!-- Panel -->
                <Card>
                    <template #title>Panel</template>
                    <template #content>
                        <Panel header="Panel Header" :toggleable="true">
                            <p class="text-text-primary">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
                                ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                                ullamco laboris nisi ut aliquip ex ea commodo consequat.
                            </p>
                        </Panel>
                    </template>
                </Card>

                <!-- Dialog & Toast -->
                <Card>
                    <template #title>Dialog & Toast</template>
                    <template #content>
                        <div class="flex flex-wrap gap-3">
                            <Button label="Show Dialog" @click="visible = true" />
                            <Button label="Success Toast" severity="success" @click="showSuccess" />
                            <Button label="Error Toast" severity="danger" @click="showError" />
                            <Button label="Info Toast" severity="info" @click="showInfo" />
                            <Button label="Warning Toast" severity="warning" @click="showWarn" />
                        </div>

                        <Dialog v-model:visible="visible" modal header="Dialog Title" :style="{ width: '50rem' }">
                            <p class="text-text-primary">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
                                ut labore et dolore magna aliqua.
                            </p>
                            <template #footer>
                                <Button label="Cancel" text @click="visible = false" />
                                <Button label="Save" @click="visible = false" />
                            </template>
                        </Dialog>

                        <Toast />
                    </template>
                </Card>
            </div>
        </div>
    </AppLayout>
</template>


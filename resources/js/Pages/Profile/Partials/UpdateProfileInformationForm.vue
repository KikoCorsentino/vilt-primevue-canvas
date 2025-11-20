<script setup>
import { computed, ref } from 'vue';
import { useForm, usePage } from '@inertiajs/vue3';
import InputLabel from '@/Components/InputLabel.vue';
import InputText from 'primevue/inputtext';
import Message from 'primevue/message';
import Button from 'primevue/button';
import { update as updateProfile } from '@/actions/Laravel/Fortify/Http/Controllers/ProfileInformationController';

const page = usePage();
const auth = computed(() => page.props.auth);

const props = defineProps({
    mustVerifyEmail: {
        type: Boolean,
        default: false,
    },
});

const form = useForm({
    name: auth.value.user.name,
    email: auth.value.user.email,
});

const emailChanged = computed(() => form.email !== auth.value.user.email);

const submit = () => {
    form.put(updateProfile(), {
        preserveScroll: true,
        onSuccess: () => {
            if (props.mustVerifyEmail && emailChanged.value) {
                // Email verification notice will be shown
            }
        },
    });
};
</script>

<template>
    <div>
        <form @submit.prevent="submit">
            <div>
                <InputLabel for="name" value="Name" required />

                <InputText
                    id="name"
                    v-model="form.name"
                    type="text"
                    class="mt-1 block w-full"
                    :class="{ 'p-invalid': form.errors.name }"
                    required
                    autofocus
                    autocomplete="name"
                />

                <Message v-if="form.errors.name" severity="error" :closable="false" class="mt-1">
                    {{ form.errors.name }}
                </Message>
            </div>

            <div class="mt-4">
                <InputLabel for="email" value="Email" required />

                <InputText
                    id="email"
                    v-model="form.email"
                    type="email"
                    class="mt-1 block w-full"
                    :class="{ 'p-invalid': form.errors.email }"
                    required
                    autocomplete="username"
                />

                <Message v-if="form.errors.email" severity="error" :closable="false" class="mt-1">
                    {{ form.errors.email }}
                </Message>
            </div>

            <div v-if="mustVerifyEmail && emailChanged" class="mt-4">
                <Message severity="info" :closable="false">
                    Your email address is unverified. Please click the link in the email we sent you to verify your email address.
                </Message>
            </div>

            <div class="flex items-center justify-end mt-6">
                <Button
                    type="submit"
                    :loading="form.processing"
                    :disabled="form.processing"
                    label="Save"
                />
            </div>
        </form>
    </div>
</template>


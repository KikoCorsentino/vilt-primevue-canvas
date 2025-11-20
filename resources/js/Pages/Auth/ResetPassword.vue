<script setup>
import { Head, Link } from '@inertiajs/vue3';
import { useForm } from '@inertiajs/vue3';
import GuestLayout from '@/Layouts/GuestLayout.vue';
import InputLabel from '@/Components/InputLabel.vue';
import Button from 'primevue/button';
import InputText from 'primevue/inputtext';
import Password from 'primevue/password';
import Message from 'primevue/message';
import { login } from '@/routes';
import { update as resetPasswordUpdate } from '@/routes/password';

const props = defineProps({
    email: {
        type: String,
        required: true,
    },
    token: {
        type: String,
        required: true,
    },
});

const form = useForm({
    token: props.token,
    email: props.email,
    password: '',
    password_confirmation: '',
});

const submit = () => {
    form.post(resetPasswordUpdate(), {
        onFinish: () => form.reset('password', 'password_confirmation'),
    });
};
</script>

<template>
    <GuestLayout>
        <Head title="Reset Password" />

        <form @submit.prevent="submit" class="space-y-4">
            <div>
                <InputLabel for="email" value="Email" />
                <InputText
                    id="email"
                    v-model="form.email"
                    type="email"
                    class="w-full"
                    required
                    readonly
                    autocomplete="username"
                />
            </div>

            <div>
                <InputLabel for="password" value="Password" required />
                <Password
                    id="password"
                    v-model="form.password"
                    class="w-full"
                    fluid
                    :class="{ 'p-invalid': form.errors.password }"
                    required
                    autofocus
                    autocomplete="new-password"
                />
                <Message v-if="form.errors.password" severity="error" :closable="false" class="mt-1">
                    {{ form.errors.password }}
                </Message>
            </div>

            <div>
                <InputLabel for="password_confirmation" value="Confirm Password" required />
                <Password
                    id="password_confirmation"
                    v-model="form.password_confirmation"
                    class="w-full"
                    fluid
                    :class="{ 'p-invalid': form.errors.password_confirmation }"
                    :feedback="false"
                    toggleMask
                    required
                    autocomplete="new-password"
                />
                <Message v-if="form.errors.password_confirmation" severity="error" :closable="false" class="mt-1">
                    {{ form.errors.password_confirmation }}
                </Message>
            </div>

            <div class="flex items-center justify-end">
                <Button
                    type="submit"
                    :loading="form.processing"
                    :disabled="form.processing"
                    label="Reset Password"
                />
            </div>
        </form>
    </GuestLayout>
</template>


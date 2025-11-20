<script setup>
import { Head, Link } from '@inertiajs/vue3';
import { useForm } from '@inertiajs/vue3';
import GuestLayout from '@/Layouts/GuestLayout.vue';
import InputLabel from '@/Components/InputLabel.vue';
import Button from 'primevue/button';
import InputText from 'primevue/inputtext';
import Password from 'primevue/password';
import Checkbox from 'primevue/checkbox';
import Message from 'primevue/message';
import { login, register } from '@/routes';
import { store as loginStore } from '@/actions/Laravel/Fortify/Http/Controllers/AuthenticatedSessionController';
import { request as forgotPassword } from '@/routes/password';

const form = useForm({
    email: '',
    password: '',
    remember: false,
});

const submit = () => {
    form.post(loginStore(), {
        onFinish: () => form.reset('password'),
    });
};
</script>

<template>
    <GuestLayout>
        <Head title="Log in" />

        <form @submit.prevent="submit" class="space-y-4">
            <div>
                <InputLabel for="email" value="Email" required />
                <InputText
                    id="email"
                    v-model="form.email"
                    type="email"
                    class="w-full"
                    :class="{ 'p-invalid': form.errors.email }"
                    required
                    autofocus
                />
                <Message v-if="form.errors.email" severity="error" :closable="false" class="mt-1">
                    {{ form.errors.email }}
                </Message>
            </div>

            <div>
                <InputLabel for="password" value="Password" required />
                <Password
                    id="password"
                    v-model="form.password"
                    class="w-full"
                    fluid
                    :class="{ 'p-invalid': form.errors.password }"
                    :feedback="false"
                    toggleMask
                    required
                    autocomplete="current-password"
                />
                <Message v-if="form.errors.password" severity="error" :closable="false" class="mt-1">
                    {{ form.errors.password }}
                </Message>
            </div>

            <div class="flex items-center">
                <Checkbox v-model="form.remember" inputId="remember" binary />
                <label for="remember" class="ml-2 text-sm text-text-muted cursor-pointer">
                    Remember me
                </label>
            </div>

            <div class="flex items-center justify-end">
                <Link
                    :href="forgotPassword.url()"
                    class="underline text-sm text-text-muted hover:text-text-primary"
                >
                    Forgot your password?
                </Link>
            </div>

            <div class="flex items-center justify-end">
                <Button
                    type="submit"
                    :loading="form.processing"
                    :disabled="form.processing"
                    label="Log in"
                />
            </div>

            <div class="mt-6 text-center">
                <span class="text-sm text-text-muted">
                    Don't have an account?
                    <Link
                        :href="register.url()"
                        class="underline text-primary-500 hover:text-primary-600"
                    >
                        Register
                    </Link>
                </span>
            </div>
        </form>
    </GuestLayout>
</template>


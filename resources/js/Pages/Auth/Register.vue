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
import { store as registerStore } from '@/actions/Laravel/Fortify/Http/Controllers/RegisteredUserController';

const form = useForm({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
    terms: false,
});

const submit = () => {
    form.post(registerStore(), {
        onFinish: () => form.reset('password', 'password_confirmation'),
    });
};
</script>

<template>
    <GuestLayout>
        <Head title="Register" />

        <form @submit.prevent="submit" class="space-y-4">
            <div>
                <InputLabel for="name" value="Name" required />
                <InputText
                    id="name"
                    v-model="form.name"
                    type="text"
                    class="w-full"
                    :class="{ 'p-invalid': form.errors.name }"
                    required
                    autofocus
                    autocomplete="name"
                />
                <Message v-if="form.errors.name" severity="error" :closable="false" class="mt-1">
                    {{ form.errors.name }}
                </Message>
            </div>

            <div>
                <InputLabel for="email" value="Email" required />
                <InputText
                    id="email"
                    v-model="form.email"
                    type="email"
                    class="w-full"
                    :class="{ 'p-invalid': form.errors.email }"
                    required
                    autocomplete="username"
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
                    toggleMask
                    required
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

            <div>
                <div class="flex items-start">
                    <Checkbox
                        v-model="form.terms"
                        inputId="terms"
                        binary
                        :class="{ 'p-invalid': form.errors.terms }"
                        required
                    />
                    <label for="terms" class="ml-2 text-sm text-text-muted cursor-pointer">
                        I agree to the
                        <a
                            href="#"
                            target="_blank"
                            class="underline text-primary-500 hover:text-primary-600"
                        >
                            Terms of Service
                        </a>
                        and
                        <a
                            href="#"
                            target="_blank"
                            class="underline text-primary-500 hover:text-primary-600"
                        >
                            Privacy Policy
                        </a>
                    </label>
                </div>
                <Message v-if="form.errors.terms" severity="error" :closable="false" class="mt-1">
                    {{ form.errors.terms }}
                </Message>
            </div>

            <div class="flex items-center justify-end gap-4">
                <Link
                    :href="login.url()"
                    class="underline text-sm text-text-muted hover:text-text-primary"
                >
                    Already registered?
                </Link>

                <Button
                    type="submit"
                    :loading="form.processing"
                    :disabled="form.processing"
                    label="Register"
                />
            </div>
        </form>
    </GuestLayout>
</template>


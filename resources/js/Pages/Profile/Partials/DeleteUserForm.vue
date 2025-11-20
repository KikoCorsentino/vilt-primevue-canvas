<script setup>
import { computed, ref } from 'vue';
import { useForm, usePage } from '@inertiajs/vue3';
import Button from 'primevue/button';
import Dialog from 'primevue/dialog';
import InputLabel from '@/Components/InputLabel.vue';
import Password from 'primevue/password';
import Message from 'primevue/message';

const confirmingUserDeletion = ref(false);
const page = usePage();
const username = computed(() => page.props.auth?.user?.email ?? '');

const form = useForm({
    password: '',
});

const confirmUserDeletion = () => {
    confirmingUserDeletion.value = true;
};

const deleteUser = () => {
    form.delete('/user', {
        preserveScroll: true,
        onSuccess: () => {
            confirmingUserDeletion.value = false;
        },
        onError: () => {
            form.reset('password');
        },
        onFinish: () => {
            form.reset();
        },
    });
};
</script>

<template>
    <div>
        <div class="mb-4 text-sm text-text-muted">
            Once your account is deleted, all of its resources and data will be permanently deleted. Before deleting your
            account, please download any data or information that you wish to retain.
        </div>

        <Button
            type="button"
            severity="danger"
            @click="confirmUserDeletion"
            label="Delete Account"
        />

        <!-- Delete Account Confirmation Dialog -->
        <Dialog
            v-model:visible="confirmingUserDeletion"
            modal
            header="Delete Account"
            :style="{ width: '25rem' }"
        >
            <form @submit.prevent="deleteUser">
                <input
                    v-if="username"
                    type="text"
                    name="username"
                    :value="username"
                    autocomplete="username"
                    class="sr-only"
                    tabindex="-1"
                    aria-hidden="true"
                    readonly
                />

                <p class="mt-1 text-sm text-text-muted mb-4">
                    Are you sure you want to delete your account? Once your account is deleted, all of its resources
                    and data will be permanently deleted. Please enter your password to confirm you would like to
                    permanently delete your account.
                </p>

                <div class="mb-4">
                    <InputLabel for="delete_password" value="Password" required />

                    <Password
                        id="delete_password"
                        v-model="form.password"
                        class="mt-1 block w-full"
                        :class="{ 'p-invalid': form.errors.password }"
                        fluid
                        :feedback="false"
                        toggleMask
                        required
                        autofocus
                        autocomplete="current-password"
                    />

                    <Message v-if="form.errors.password" severity="error" :closable="false" class="mt-1">
                        {{ form.errors.password }}
                    </Message>
                </div>
            </form>

            <template #footer>
                <Button
                    type="button"
                    outlined
                    @click="confirmingUserDeletion = false"
                    label="Cancel"
                />
                <Button
                    type="button"
                    severity="danger"
                    @click="deleteUser"
                    :loading="form.processing"
                    :disabled="form.processing"
                    label="Delete Account"
                />
            </template>
        </Dialog>
    </div>
</template>


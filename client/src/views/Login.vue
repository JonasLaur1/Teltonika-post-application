<script setup lang="ts">
import { useAuthStore } from '@/store/AuthStore';
import { useForm, Field, Form, ErrorMessage, defineRule } from 'vee-validate';
import { required, email, min } from '@vee-validate/rules';

const authStore = useAuthStore();

defineRule('required', required);
defineRule('email', email);
defineRule('min', min);

const { handleSubmit, errors, isSubmitting } = useForm({
  initialValues: {
    email: '',
    password: ''
  }
});

const onSubmit = async (values: any) => {
  try {
    await authStore.login(values.email, values.password);
  } catch (error) {
    console.error('Login failed:', error);
  }
};
</script>

<template>
  <Form @submit="onSubmit" class="flex justify-center items-center flex-col gap-2 mt-4">
    <div class="input validator">
      <svg class="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <g
          stroke-linejoin="round"
          stroke-linecap="round"
          stroke-width="2.5"
          fill="none"
          stroke="currentColor"
        >
          <rect width="20" height="16" x="2" y="4" rx="2"></rect>
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
        </g>
      </svg>
      <Field 
        name="email"
        type="email"
        placeholder="mail@example.com"
        rules="required|email"
        :class="{ 'border-red-500': errors.email }"
      />
    </div>
    <ErrorMessage name="email" class="text-red-500 text-sm" />

    <div class="input validator">
      <svg class="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <g
          stroke-linejoin="round"
          stroke-linecap="round"
          stroke-width="2.5"
          fill="none"
          stroke="currentColor"
        >
          <path
            d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"
          ></path>
          <circle cx="16.5" cy="7.5" r=".5" fill="currentColor"></circle>
        </g>
      </svg>
      <Field 
        name="password"
        type="password"
        placeholder="Password"
        rules="required|min:6"
        :class="{ 'border-red-500': errors.password }"
      />
    </div>
    <ErrorMessage name="password" class="text-red-500 text-sm" />

    <button 
      type="submit"
      class="btn btn-primary"
      :disabled="isSubmitting"
      :class="{ 'loading': isSubmitting }"
    >
      {{ isSubmitting ? 'Logging in...' : 'Log in' }}
    </button>
  </Form>
</template>
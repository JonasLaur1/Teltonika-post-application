<script setup lang="ts">
import { useForm, Field, ErrorMessage, defineRule, configure, Form } from "vee-validate";
import { required, min, alpha_spaces, max } from "@vee-validate/rules";
import type Author from "@/types/Author";

defineRule("required", required);
defineRule("min", (value: string) => {
  if (!value || value.trim().length === 0) {
    return true;
  }
  const trimmedValue = value.replace(/\s+/g, "").trim();
  if (trimmedValue.length > 2) {
    return true;
  }
  return false;
});
defineRule("max", (value: string) => {
  if (!value || value.trim().length === 0) {
    return true;
  }
  const trimmedValue = value.replace(/\s+/g, "").trim();
  if (trimmedValue.length <= 20) {
    return true;
  }
  return false;
});
defineRule("lettersSpaces", alpha_spaces);
defineRule("firstUpperCase", (value: string) => {
  if (!value || value.length === 0) {
    return true;
  }
  const firstChar = value.trim().charAt(0);
  if (firstChar === firstChar.trim().toUpperCase()) {
    return true;
  }
  return "The first letter has to be uppercase.";
});
configure({
  generateMessage: (ctx: any) => {
    const messages: Record<string, string> = {
      required: `${ctx.field} is required.`,
      min: `${ctx.field} must be at least ${ctx.rule?.params[0]} characters.`,
      max: `${ctx.field} must not exceed ${ctx.rule?.params[0]} characters.`,
      lettersSpaces: `${ctx.field} can only contain letters and spaces.`,
    };

    return messages[ctx.rule?.name!] || `${ctx.field} is invalid.`;
  },
});

defineProps<{
  author: Author;
  onSubmit: (values: any) => void;
}>();
</script>

<template>
  <div class="max-w-md mx-auto mt-10 p-6 rounded-2xl">
    <h2 class="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-6 text-center">
      Edit Author
    </h2>
    <Form class="space-y-4" :initial-values="{ name: author.name, surname: author.surname, id: author.id }" @submit="onSubmit">
      <Field
        name="name"
        as="input"
        type="text"
        label="Name"
        rules="required|min:3|lettersSpaces|max:20|firstUpperCase"
        class="input input-bordered w-full rounded-xl px-4 py-2 border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200 focus:ring-2"
      />
      <ErrorMessage name="name" class="text-red-500 text-sm mt-1 block" />
      <Field
        name="surname"
        as="input"
        type="text"
        label="Name"
        rules="required|min:3|lettersSpaces|max:20|firstUpperCase"
        class="input input-bordered w-full rounded-xl px-4 py-2 border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200 focus:ring-2"
      />
      <ErrorMessage name="surname" class="text-red-500 text-sm mt-1 block" />
      <div>
        <button
          type="submit"
          class="btn btn-primary rounded-xl px-6 py-2 shadow-md hover:scale-105 transition-transform"
        >
          Apply changes
        </button>
      </div>
    </Form>
  </div>
</template>

<style scoped></style>

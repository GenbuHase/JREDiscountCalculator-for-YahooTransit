<template>
  <span class="jre-discount-tag ml-2 inline-flex items-center text-[#009900] font-bold text-sm">
    (株主優待: {{ formattedPrice }})
  </span>
</template>

<script setup lang="ts">
  import { computed } from 'vue';

  const props = defineProps<{
    price: number;
  }>();

  const formattedPrice = computed(() => {
    return new Intl.NumberFormat('ja-JP', { style: 'currency', currency: 'JPY' }).format(props.price);
  });
</script>

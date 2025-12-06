<template>
  <v-app-bar>
    <v-toolbar-title @click="$router.push('/')" style="cursor: pointer"
      >Shopping Website</v-toolbar-title
    >
    <v-spacer></v-spacer>
    <v-btn class="text-none" @click="$router.push('/cart')" icon>
      <v-badge :content="cartStore.formattedCart.length" :value="cartStore.formattedCart.length" color="red">
        <v-icon>mdi-cart</v-icon>
      </v-badge>
    </v-btn>
    <v-btn class="text-none" icon @click="toggleTheme">
      <v-icon>{{
        theme.global.current.value.dark
          ? "mdi-weather-sunny"
          : "mdi-weather-night"
      }}</v-icon>
    </v-btn>
  </v-app-bar>
</template>

<script setup>
import { useTheme } from "vuetify";
import { useCartStore } from "~/stores/cart";

const theme = useTheme();

const toggleTheme = () => {
  theme.global.name.value = theme.global.current.value.dark ? "light" : "dark";
};

const cartStore = useCartStore();
</script>

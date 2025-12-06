<template>
  <div>
    <v-container>
      <v-row class="my-5">
        <v-col cols="12">
          <v-btn @click="grid = !grid" :class="{ 'bg-primary': grid }">
            <v-icon>mdi-view-list</v-icon>
          </v-btn>
          <v-btn
            @click="grid = !grid"
            :class="{ 'bg-primary': !grid }"
            class="ml-3"
          >
            <v-icon>mdi-apps</v-icon>
          </v-btn>
        </v-col>
      </v-row>
      <v-rw>
        <v-col cols="12">
          <v-row v-show="grid">
            <v-col cols="12" lg="3" md="4" sm="6" v-for="product in products" :key="product.id">
              <v-card>
                <v-img :src="product.image" height="300px" cover></v-img>
                <v-card-title>{{ product.name }}</v-card-title>
                <v-card-text>{{ product.description }}</v-card-text>
                <v-card-actions>
                  <v-btn color="primary" @click="cartStore.add(product.id)">Add to Cart</v-btn>
                </v-card-actions>
              </v-card>
            </v-col>
          </v-row>
          <v-row v-show="!grid">
            <v-col cols="12" v-for="product in products" :key="product.id">
              <v-card class="d-flex">
                <v-col cols="4">
                  <v-img :src="product.image" height="300px" cover></v-img>
                </v-col>
                <v-col cols="8">
                  <v-card-title>{{ product.name }}</v-card-title>
                  <v-card-text>{{ product.description }}</v-card-text>
                  <v-card-actions>
                    <v-btn color="primary" @click="cartStore.add(product.id)">Add to Cart</v-btn>
                  </v-card-actions>
                </v-col>
              </v-card>
            </v-col>
          </v-row>
        </v-col>
      </v-rw>
    </v-container>
  </div>
</template>

<script setup>
import { ref } from "vue";
import productsData from "@/data.js";

const products = ref(productsData);
const grid = ref(true);
const cartStore = useCartStore();
</script>

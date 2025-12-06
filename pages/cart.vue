<template>
  <div class="py-6">
    <v-row>
      <v-col md="8">
        <v-card class="py-5 px-4" style="max-height: 500px; overflow-y: auto">
          <v-card-title class="mb-5"> My Cart </v-card-title>
          <v-card-text v-if="cartStore.formattedCart.length">
            <div
              v-for="item in cartStore.formattedCart"
              :key="item.id"
              class="mb-3"
            >
              <v-row>
                <v-col sm="12" lg="4" md="4" >
                  <div class="d-flex align-center no-wrap">
                    <img
                      :src="item.image"
                      alt=""
                      style="width: 90px; height: 90px; object-fit: cover"
                    />
                    <h3 class="text.capitalize ml-3">{{ item.name }}</h3>
                  </div>
                </v-col>
                <v-col cols="12" md="6" lg="5" sm="4">
                  <div
                    class="d-flex justify-space-between align-center no-wrap w-full h-100"
                  >
                    <span
                      class="d-flex align-center pa-3"
                      style="cursor: pointer"
                      @click="cartStore.add(item.id)"
                    >
                      <v-icon>mdi-plus</v-icon>
                    </span>
                    <span class="number d-flex align-center pa-3">
                      {{ item.quantity }}
                    </span>
                    <span
                      class="d-flex align-center pa-3"
                      style="cursor: pointer"
                      @click="cartStore.remove(item.id)"
                    >
                      <v-icon>mdi-minus</v-icon>
                    </span>
                  </div>
                </v-col>
                <v-col cols="12" md="4" lg="3" sm="4" class="d-flex align-center pl-16">
                  <span class="mr-16">{{ item.quantity * item.price }}</span>
                  <v-btn @click="cartStore.removeProduct(item.id)" icon>
                    <v-icon color="red">mdi-delete</v-icon>
                  </v-btn>
                </v-col>
              </v-row>
            </div>
          </v-card-text>
          <v-card-text class="text-center" v-else>
            <v-btn class="mx-auto" @click="$router.push('/')" color="primary">
              Your Cart Is Empty
            </v-btn>
          </v-card-text>
        </v-card>
      </v-col>
      <v-col v-if="cartStore.total" md="4">
        <v-card class="py-5 px-4">
          <v-card-title>Order Summary</v-card-title>
          <v-card-text>
            <div class="d-flex align-center justify-space-between mb-4">
              <p class="ma-0">Subtotal</p>
              <p class="text-primary">{{ cartStore.total }}</p>
            </div>
            <div class="d-flex align-center justify-space-between mb-4">
              <p class="ma-0">Tax</p>
              <p class="text-primary">0</p>
            </div>
            <div class="d-flex align-center justify-space-between mb-4">
              <p class="ma-0">Shipping Price</p>
              <p class="text-primary">0</p>
            </div>
            <v-divider></v-divider>
            <div class="py-3 d-flex align-center justify-space-between mb-4">
              <p class="ma-0">Order Total</p>
              <p class="text-primary">{{ cartStore.total }}</p>
            </div>
            <v-btn color="primary" block @click="cartStore.checkout"> Checkout </v-btn>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>
<script setup>
const cartStore = useCartStore();
</script>

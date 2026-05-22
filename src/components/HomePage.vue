<template>
  <section class="home-page">
    <div class="hero">
      <div>
        <p class="page-label">RIDEREADY</p>

        <h1>Интернет-магазин велосипедов</h1>

        <p>
          RideReady — магазин современных велосипедов
          для города, спорта и активного отдыха.
        </p>

        <RouterLink class="card-btn" :to="{ name: 'catalog' }">
          Перейти в каталог
        </RouterLink>
      </div>

      <img
        src="https://images.unsplash.com/photo-1511994298241-608e28f14fde?w=900"
        alt="bike"
      >
    </div>
  </section>
</template>
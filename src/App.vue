<template>
  <div>
    <router-view></router-view>
  </div>
</template>

<style lang="scss">
@import "./assets/scss/variables";

/* Conteneur commun à toutes les sections */
.section {
  width: 100%;
  display: flex;
  justify-content: center;
  padding: 110px 0;
  position: relative;
  z-index: 1;

  &__inner {
    width: $section-width;
    max-width: $secondary-width;
  }
}

/* Titre de section : "01. About ───────" */
.section__title {
  display: flex;
  align-items: center;
  gap: 18px;
  font-family: $primary-font;
  font-weight: 700;
  font-size: clamp(24px, 3.2vw, 32px);
  color: $primary-color;
  margin-bottom: 48px;
  white-space: nowrap;

  span {
    color: #2C3E50;
  }

  &::after {
    content: "";
    flex: 0 1 260px;
    height: 1px;
    background-color: #d5d8dc;
  }
}

.section__lede {
  font-family: $secondary-font;
  color: #5D6D7E;
  max-width: 640px;
  margin: -28px 0 48px;
  line-height: 1.7;
}

@media (max-width: 800px) {
  .section {
    padding: 80px 0;
  }
}
</style>

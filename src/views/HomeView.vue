<template>
  <div>
    <NavbarComponent />
    <Headercomponent />
    <Introtekstcomponent />
    <ButtonCardGroup />
    <Plaatsbeschrijving />

    <!-- Diensten sectie met ID -->
    <div id="diensten">
      <Onzedienstencomponent />
    </div>

    <Plaatsbeschrijvingheader />

    <!-- Contact sectie met ID -->
    <div id="contact">
      <Contactcomponent />
    </div>
    <FooterComponent />
  </div>
</template>

<script>
import Headercomponent from "@/components/Headercomponent.vue";
import Introtekstcomponent from "@/components/Introtekstcomponent.vue";
import Contactcomponent from "@/components/ContactComponent.vue";
import Onzedienstencomponent from "@/components/Onzedienstencomponent.vue";
import Plaatsbeschrijving from "@/components/Plaatsbeschrijving.vue";
import Plaatsbeschrijvingheader from "@/components/Plaatsbeschrijvingheader.vue";
import Navbarcomponent from "@/components/Navbarcomponent.vue";
import Footercomponent from "@/components/Footercomponent.vue";
import ButtonCardGroup from "@/components/ButtonCardGroup.vue";

export default {
  components: {
    Headercomponent,
    Introtekstcomponent,
    ButtonCardGroup,
    Contactcomponent,
    Onzedienstencomponent,
    Plaatsbeschrijving,
    Plaatsbeschrijvingheader,
    Navbarcomponent,
    Footercomponent,
  },
};
</script>

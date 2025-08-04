<template>
  <div>
    <NavbarComponent />
    <HeaderComponent />
    <IntroTekstComponent />
    <ButtonCardGroup />
    <Plaatsbeschrijving />

    <!-- Diensten sectie met ID -->
    <div id="diensten">
      <OnzeDienstenComponent />
    </div>

    <PlaatsbeschrijvingHeader />

    <!-- Contact sectie met ID -->
    <div id="contact">
      <ContactComponent />
    </div>

    <FooterComponent />
  </div>
</template>

<script>
import HeaderComponent from "@/components/Headercomponent.vue";
import IntroTekstComponent from "@/components/Introtekstcomponent.vue";
import ContactComponent from "@/components/ContactComponent.vue";
import OnzeDienstenComponent from "@/components/Onzedienstencomponent.vue";
import Plaatsbeschrijving from "@/components/Plaatsbeschrijving.vue";
import PlaatsbeschrijvingHeader from "@/components/Plaatsbeschrijvingheader.vue";
import NavbarComponent from "@/components/Navbarcomponent.vue";
import FooterComponent from "@/components/Footercomponent.vue";
import ButtonCardGroup from "@/components/ButtonCardGroup.vue";

export default {
  components: {
    HeaderComponent,
    IntroTekstComponent,
    ContactComponent,
    OnzeDienstenComponent,
    Plaatsbeschrijving,
    PlaatsbeschrijvingHeader,
    NavbarComponent,
    FooterComponent,
    ButtonCardGroup,
  },
};
</script>

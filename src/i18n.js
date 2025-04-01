import { createI18n } from 'vue-i18n'

const messages = {
  en: {
    // Compatibele structuur met originele keys
    footer: {
      logoAlt: "Company Logo",
      services: "Services",
      pricing: "Pricing",
      contact: "Contact",
      social: {
        facebook: "Facebook",
        instagram: "Instagram",
        twitter: "Twitter",
        linkedin: "LinkedIn"
      },
      rightsReserved: "All Rights Reserved",
      builtBy: "Built by {company} with"
    },
    navbar: {
      logoAlt: "Company Logo",
      services: "Services",
      pricing: "Pricing",
      contact: "Contact",
      inspectionRequest: "Inspection Request",
      inspectionRequestAlert: "Inspection requested!",
      language: "NL"
    },
    header: {
      title: "Let an expert draw up your property description",
      subtitle: "ISnv is your expert for property descriptions of rental agreements & works",
      buttonText: "REQUEST PROPERTY DESCRIPTION",
      alertMessage: "Property description requested!"
    },
    introText: {
      content: "Are you planning to rent or lease out? Then a property description is required: an accurate written representation of the condition of the house or apartment. This is mandatory for rental properties, while for construction works or the sale of a property it is optional."
    },
    placeDescription: {
      titleBeforeLink: "The importance of a property description for",
      linkText: "rental and construction",
      paragraph1: "A property description is mandatory for all rental contracts drawn up since May 18, 2007, except for lease agreements for farms and agricultural land.",
      paragraph2: "A detailed description of the rental property indicates - both at the beginning and at the end of the rental contract - who is responsible for any damage and who will have to compensate.",
      paragraph3: "The counter-description gives you as owner; but also as tenant protection over the condition of the property. Any defects may come to light before or during the term of the lease.",
      paragraph4: "When drawing up a property description, the owner and tenant or a representative must be present. They must also be signed by both parties. The costs can be agreed between owner and tenant.",
      paragraph5: "When registering the rental contract, the property description must be added to the rental contract.",
      paragraph6: "Any changes made to the property can be recorded in an 'appendix'; this is then added to the property description.",
      paragraph7: "At the end of the rental contract, your property must be in the condition it was in at the beginning of the rental contract."
    },
    services: {
      title: "Our Services",
      description: "Property descriptions and online real estate marketing for project developers",
      items: {
        rental: {
          title: "Rental property description",
          alt: "Keys for rental property"
        },
        construction: {
          title: "Construction property description",
          alt: "Construction site supervisor"
        },
        marketing: {
          title: "Online real estate marketing",
          alt: "Real estate blueprints"
        }
      }
    },
    quote: {
      customTitle: "Custom property description - fast and accurate.",
      subtitle: "Curious about the costs? Request a free quote now!",
      buttonText: "Request free quote"
    },
    contact: {
      title: "Discuss your next project?",
      subtitle: "Fill out the form or call us for a free consultation.",
      addressLabel: "Address",
      country: "Belgium",
      street: "Galgeveldstraat 88",
      city: "B-3293 Diest",
      email: "immoseber@yahoo.com",
      phone: "(+32)0493/376437"
    },
    contactForm: {
      firstName: "First name",
      lastName: "Last name",
      email: "Email",
      phone: "Phone",
      address: "Address",
      subject: "Subject",
      message: "Message",
      submitButton: "Send message",
      successMessage: "Message sent successfully!",
      errorMessage: "An error occurred while sending: "
    },

    // Nieuwe gestructureerde keys voor toekomstige migratie
    _newStructure: {
      common: {
        companyName: "ISnv"
      }
    }
  },
  nl: {
    // Zelfde structuur als Engelse versie
    footer: {
      logoAlt: "Bedrijfslogo",
      services: "Diensten",
      pricing: "Tarieven",
      contact: "Contact",
      social: {
        facebook: "Facebook",
        instagram: "Instagram",
        twitter: "Twitter",
        linkedin: "LinkedIn"
      },
      rightsReserved: "Alle rechten voorbehouden",
      builtBy: "Gebouwd door {company} met"
    },
    navbar: {
      logoAlt: "Bedrijfslogo",
      services: "Diensten",
      pricing: "Tarieven",
      contact: "Contact",
      inspectionRequest: "Keuring Aanvraag",
      inspectionRequestAlert: "Keuring aangevraagd!",
      language: "EN"
    },
    header: {
      title: "Laat een deskundige jouw plaatsbeschrijving opstellen",
      subtitle: "ISnv is uw expert voor plaatsbeschrijvingen van huurovereenkomsten & werken",
      buttonText: "PLAATSBESCHRIJVING AANVRAGEN",
      alertMessage: "Plaatsbeschrijving aangevraagd!"
    },
    introText: {
      content: "Bent u van plan te huren of te verhuren? Dan is een plaatsbeschrijving vereist: een nauwkeurige schriftelijke weergave van de staat van de woning of het appartement. Dit is verplicht voor huurwoningen, terwijl het bij bouwwerken of de verkoop van een woning optioneel is."
    },
    placeDescription: {
      titleBeforeLink: "Het belang van een plaatsbeschrijving bij",
      linkText: "huur en werken",
      paragraph1: "Een plaatsbeschrijving is verplicht voor alle huurcontracten die sinds 18 mei 2007 worden opgemaakt, behalve voor pachtovereenkomsten voor boerderijen en landbouwgronden.",
      paragraph2: "Een gedetailleerde beschrijving van de huurwoning geeft aan - zowel aan het begin als op het einde van het huurcontract - wie verantwoordelijk is voor eventuele schade wie zal moeten vergoeden.",
      paragraph3: "De tegenstelbare plaatsbeschrijving geeft je als eigenaar; maar ook als huurder bescherming over de staat van de woning. De eventuele gebreken kunnen aan het licht komen voor of in de loop van de duur van het huurcontract.",
      paragraph4: "Bij het opmaken van een plaatsbeschrijf moeten eigenaar en huurder of een vertegenwoordiger aanwezig zijn. Ze moeten ook door beiden ondertekend worden. De kosten hiervan kunnen tussen eigenaar en huurder afgesproken worden.",
      paragraph5: "Bij de registratie van het huurcontract moet de plaatsbeschrijving aan het huurcontract worden toegevoegd.",
      paragraph6: "Alle wijzigingen die er aan de woning worden aangebracht, kunnen vastgelegd worden in een 'aanhangsel'; deze wordt dan aan de plaatsbeschrijving toegevoegd.",
      paragraph7: "Bij einde van het huurcontract moet je woning in zijn toestand waarin het zich bevond bij begin van het huurcontract."
    },
    services: {
      title: "Onze diensten",
      description: "Plaatsbeschrijvingen en online vastgoed marketing voor projectontwikkelaars",
      items: {
        rental: {
          title: "Plaatsbeschrijving huur",
          alt: "Sleutels voor huurwoning"
        },
        construction: {
          title: "Plaatsbeschrijving werken",
          alt: "Bouwplaats supervisor"
        },
        marketing: {
          title: "Online vastgoed marketing",
          alt: "Vastgoed bouwplannen"
        }
      }
    },
    quote: {
      customTitle: "Plaatsbeschrijving op maat – snel en nauwkeurig.",
      subtitle: "Benieuwd naar de kosten? Vraag nu een vrijblijvende offerte aan!",
      buttonText: "Gratis offerte aanvragen"
    },
    contact: {
      title: "Je volgende project bespreken?",
      subtitle: "Vul het formulier in of bel ons voor een gratis adviesgesprek.",
      addressLabel: "Adres",
      country: "België",
      street: "Galgeveldstraat 88",
      city: "B-3293 Diest",
      email: "immoseber@yahoo.com",
      phone: "(+32)0493/376437"
    },
    contactForm: {
      firstName: "Naam",
      lastName: "Achternaam",
      email: "Email",
      phone: "Telefoon",
      address: "Adres",
      subject: "Onderwerp",
      message: "Bericht",
      submitButton: "Bericht verzenden",
      successMessage: "Bericht succesvol verzonden!",
      errorMessage: "Er is een fout opgetreden bij het verzenden: "
    }
  }
}

export default createI18n({
  legacy: false,
  locale: 'nl',
  fallbackLocale: 'en',
  messages,
  silentTranslationWarn: true,
  missingWarn: false,
  fallbackWarn: false
})
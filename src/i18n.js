import { createI18n } from 'vue-i18n'

const messages = {
  en: {
    // Compatibele structuur met originele keys
    footer: {
      cookiePolicy: "Cookie Policy",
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
    "pricing": {
    "title": "Pricing",
    "subtitle": "Clear property descriptions without surprises",
    "propertyType": "Property type",
    "priceExclVat": "Price per item (excl. VAT)",
    "priceInclVat": "Price per item (incl. 21% VAT)",
    "garage": "Garage*",
    "studio": "Studio / student room",
    "oneBedroom": "1-bedroom apartment",
    "twoBedroom": "2-bedroom apartment",
    "threeBedroom": "3-bedroom apartment",
    "fourBedroom": "4-bedroom apartment",
    "duplex": "Duplex apartment",
    "rowHouse": "Terraced house",
    "semiDetached": "Semi-detached house",
    "bungalow": "Bungalow",
    "detachedHouse": "Detached house / villa",
    "commercial": "Commercial property*",
    "quote": "Quote",
    "contactForQuote": "Contact us for a free quote",
    "extraOptions": "Extra options",
    "option": "Option",
    "extraBathroom": "Extra bathroom / bedroom",
    "furnitureInventory": "Furniture inventory",
    "householdItems": "Small household items inventory",
    "combinedInventory": "A+B inventory",
    "leaseRegistration": "Lease registration",
    "included": "included",
    "garageIncluded": "Including garage with property",
    "smokeDetectors": "Smoke detectors",
    "numberOfDetectors": "Number of detectors",
    "shipping": "Shipping by post",
    "documentType": "Document type",
    "a4BlackWhite": "A4 copy black/white",
    "a4Color": "A4 color copy",
    "colorEnvelope": "Color envelope",
    "largeEnvelope": "Large envelope",
    "registeredLetter": "Registered letter",
    "regularLetter": "Regular letter",
    "examplePrices": "Example prices for studio description",
    "descriptionType": "Description type",
    "tenantExclVat": "Tenant (excl. VAT)",
    "tenantInclVat": "Tenant (incl. 21% VAT)",
    "ownerExclVat": "Owner (excl. VAT)",
    "ownerInclVat": "Owner (incl. 21% VAT)",
    "entry": "Entry",
    "exit": "Exit"
  },
  
    "cookiePolicy": {
      "title": "Privacy Policy",
      "lastUpdated": "Last updated",
      "introduction": {
        "title": "Introduction",
        "content": "Welcome to Fripole! We value your privacy and are committed to protecting your personal data. This privacy policy explains what data we collect, how we use it, and what your rights are."
      },
      "dataCollection": {
        "title": "What data do we collect?",
        "content": "We only collect data that you voluntarily provide to us, for example through our contact form. This may include:",
        "items": {
          "name": "Name",
          "email": "Email address",
          "message": "Message"
        }
      },
      "dataUsage": {
        "title": "How do we use your data?",
        "content": "We use your data exclusively for the following purposes:",
        "items": {
          "contact": "To contact you in response to your message",
          "analysis": "To analyze and improve our website"
        }
      },
      "cookies": {
        "title": "Cookies",
        "content": "Our website uses cookies. Cookies are small text files stored on your device. We use the following types of cookies:",
        "items": {
          "functional": "Functional cookies",
          "functionalDesc": "These are necessary for the website to function",
          "analytical": "Analytical cookies",
          "analyticalDesc": "These help us analyze website usage (e.g. via Google Analytics)"
        },
        "browserSettings": "You can disable cookies through your browser settings, but this may affect website functionality."
      },
      "rights": {
        "title": "Your rights",
        "items": {
          "access": "Right of access: You can request an overview of the data we have about you",
          "correction": "Right to rectification: You can ask us to correct inaccurate data",
          "deletion": "Right to erasure: You can request deletion of your data",
          "objection": "Right to object: You can object to the processing of your data"
        },
        "contact": "To exercise your rights, please contact us using the details below."
      },
      "dataSharing": {
        "title": "Data sharing",
        "content": "We do not share your data with third parties unless necessary for website operation (e.g. hosting provider) or when legally required."
      },
      "retention": {
        "title": "Retention period",
        "content": "We retain your data only as long as necessary for the purposes it was collected. For data provided through contact forms, we maintain a maximum retention period of 6 months."
      },
      "contact": {
        "title": "Contact",
        "content": "Do you have questions about this privacy policy or about how we use your data?",
        "email": "Email",
        "phone": "Phone"
      }
    },
    "cookieBanner": {
    "message": "We use cookies to enhance your experience. Read our",
    "policyLink": "cookie policy",
    "accept": "Accept",
    "decline": "Decline"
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
      cookiePolicy: "Cookiebeleid",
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
    },
    "pricing": {
    "title": "Tarieven",
    "subtitle": "Heldere plaatsbeschrijvingen zonder verrassingen",
    "propertyType": "Vastgoedtype",
    "priceExclVat": "Prijs per partij (excl. BTW)",
    "priceInclVat": "Prijs per partij (incl. 21% BTW)",
    "garage": "Garage*",
    "studio": "Studio / studentenkamer",
    "oneBedroom": "1-slaapkamerappartement",
    "twoBedroom": "2-slaapkamerappartement",
    "threeBedroom": "3-slaapkamerappartement",
    "fourBedroom": "4-slaapkamerappartement",
    "duplex": "Duplex appartement",
    "rowHouse": "Rijwoning",
    "semiDetached": "Halfopen bebouwing",
    "bungalow": "Bungalow",
    "detachedHouse": "Open bebouwing / villa",
    "commercial": "Commercieel vastgoed*",
    "quote": "Offerte",
    "contactForQuote": "Contacteer ons vrijblijvend voor een offerte",
    "extraOptions": "Extra opties",
    "option": "Optie",
    "extraBathroom": "Extra badkamer / slaapkamer",
    "furnitureInventory": "Inventarisatie losstaande meubels",
    "householdItems": "Inventarisatie kleine huishoudartikelen",
    "combinedInventory": "A+B inventarisatie",
    "leaseRegistration": "Registratie huurcontract",
    "included": "inclusief",
    "garageIncluded": "Opname garage bij vastgoed",
    "smokeDetectors": "Rookdetectors",
    "numberOfDetectors": "Aantal rookmelders",
    "shipping": "Verzending plaatsbeschrijving per post",
    "documentType": "Type document",
    "a4BlackWhite": "A4 kopie zwart/wit",
    "a4Color": "A4 kopie kleur",
    "colorEnvelope": "Enveloppe kleur",
    "largeEnvelope": "Enveloppe groot",
    "registeredLetter": "Aangetekende brief",
    "regularLetter": "Gewone brief",
    "examplePrices": "Voorbeeldprijzen plaatsbeschrijving studio",
    "descriptionType": "Type plaatsbeschrijving",
    "tenantExclVat": "Huurder (excl. BTW)",
    "tenantInclVat": "Huurder (incl. 21% BTW)",
    "ownerExclVat": "Eigenaar (excl. BTW)",
    "ownerInclVat": "Eigenaar (incl. 21% BTW)",
    "entry": "Intredend",
    "exit": "Uittredend"
  },
  "cookiePolicy": {
    "title": "Privacyverklaring",
    "lastUpdated": "Laatst bijgewerkt",
    "introduction": {
      "title": "Inleiding",
      "content": "Welkom bij Fripole! Wij hechten veel waarde aan uw privacy en zijn toegewijd om uw persoonlijke gegevens te beschermen. In deze privacyverklaring leggen wij uit welke gegevens wij verzamelen, hoe wij deze gebruiken en wat uw rechten zijn."
    },
    "dataCollection": {
      "title": "Welke gegevens verzamelen wij?",
      "content": "Wij verzamelen alleen de gegevens die u vrijwillig aan ons verstrekt, bijvoorbeeld via ons contactformulier. Dit kunnen de volgende gegevens zijn:",
      "items": {
        "name": "Naam",
        "email": "E-mailadres",
        "message": "Bericht"
      }
    },
    "dataUsage": {
      "title": "Hoe gebruiken wij uw gegevens?",
      "content": "Wij gebruiken uw gegevens uitsluitend voor de volgende doeleinden:",
      "items": {
        "contact": "Om contact met u op te nemen naar aanleiding van uw bericht",
        "analysis": "Om onze website te analyseren en te verbeteren"
      }
    },
    "cookies": {
      "title": "Cookies",
      "content": "Onze website maakt gebruik van cookies. Cookies zijn kleine tekstbestanden die op uw apparaat worden opgeslagen. Wij gebruiken de volgende soorten cookies:",
      "items": {
        "functional": "Functionele cookies",
        "functionalDesc": "Deze zijn noodzakelijk voor de werking van de website",
        "analytical": "Analytische cookies",
        "analyticalDesc": "Deze helpen ons om het gebruik van de website te analyseren (bijv. via Google Analytics)"
      },
      "browserSettings": "U kunt cookies uitschakelen via uw browserinstellingen, maar dit kan de functionaliteit van de website beïnvloeden."
    },
    "rights": {
      "title": "Uw rechten",
      "items": {
        "access": "Recht op inzage: U kunt ons vragen om een overzicht van de gegevens die wij over u hebben",
        "correction": "Recht op correctie: U kunt ons vragen om onjuiste gegezen te corrigeren",
        "deletion": "Recht op verwijdering: U kunt ons vragen om uw gegevens te verwijderen",
        "objection": "Recht op bezwaar: U kunt bezwaar maken tegen het gebruik van uw gegevens"
      },
      "contact": "Neem voor het uitoefenen van uw rechten contact met ons op via onderstaande contactgegevens."
    },
    "dataSharing": {
      "title": "Delen van gegevens",
      "content": "Wij delen uw gegevens niet met derden, tenzij dit noodzakelijk is voor de werking van onze website (bijv. hostingprovider) of als wij hiertoe wettelijk verplicht zijn."
    },
    "retention": {
      "title": "Bewaartermijn",
      "content": "Wij bewaren uw gegevens niet langer dan noodzakelijk is voor de doeleinden waarvoor zij zijn verzameld. Voor gegevens die via het contactformulier zijn verstrekt, hanteren wij een bewaartermijn van maximaal 6 maanden."
    },
    "contact": {
      "title": "Contact",
      "content": "Heeft u vragen over deze privacyverklaring of over het gebruik van uw gegevens?",
      "email": "E-mail",
      "phone": "Telefoon"
    }
  },
  "cookieBanner": {
    "message": "Wij gebruiken cookies om uw ervaring te verbeteren. Lees ons",
    "policyLink": "cookiebeleid",
    "accept": "Accepteren",
    "decline": "Weigeren"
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
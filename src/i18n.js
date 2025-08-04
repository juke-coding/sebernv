import { createI18n } from 'vue-i18n'

const messages = {
  en: {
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
      inspectionRequest: "Request Property Description",
      inspectionRequestAlert: "Property description requested!",
      language: "NL"
    },
    header: {
      title: "Your legal security starts with an accurate property description",
      subtitle: "An objective and detailed property description prevents disputes afterwards when moving in and out.",
      buttonText: "Request free quote",
      alertMessage: "Property description requested!",
      buttonText1: "Our services"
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
      title: "For every phase in your real estate project",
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
      addressLabel: "IMMO SEBER NV",
      street: "Galgeveldstraat 88",
      city: "B-3293 Diest",
      country: "Belgium",
      businessEmail: "Email",
      email: "immoseber@yahoo.com",
      businessPhone: "Number",
      phone: "+32 (0)470 08 60 73",
      businessKBO: "KBO",
      KBO: "BE 0437.088.532"
    },
    contactForm: {
      firstName: "Name",
      lastName: "Surname",
      email: "Email",
      phone: "Phone",
      address: "Address",
      subject: "Subject",
      message: "Message",
      submitButton: "Send your message",
      successMessage: "Message sent successfully!",
      errorMessage: "An error occurred while sending: "
    },
    detailedServices: {
      items: [
        {
          title: "Property description - What exactly do we do?",
          subtitle: "Your legal security starts with an accurate property description.",
          content: "A property description is a detailed inventory of the condition of a house or building at the time of rental or sale transfer. This document protects both the tenant and the landlord in case of disputes about damage.",
          subtitleStyle: {maxWidth: '300px'}
        },
        {
          title: "Online real estate marketing - More reach online",
          subtitle: "From foundation to sale: online reach for every construction project.",
          content: "We provide professional online promotion of real estate projects: websites, advertisements, social media and more. Visibility where it counts.",
          subtitleStyle: {maxWidth: '300px'}
        }
      ]
    },
    detailedPlaceDescription: {
      title: "What is a property description?",
      intro: "Discover why this document is essential at the start of a rental contract.",
      paragraphs: [
        "At the start of the rental contract (at the latest during the 1st month of the rental period), the tenant must draw up, date and sign a detailed property description or inventory of the property together with the landlord.",
        "The Civil Code made the property description mandatory in all regions of Belgium in September 2018. Since then, this document has been an annex to the rental contract.",
        "A property description describes the condition of a property that is drawn up before the handover of the keys.",
        "The property description is best drawn up by a real estate expert. It is legal proof in the event of a possible conflict between the parties who signed the rental contract."
      ],
      stepsIntro: "The property description must be drawn up in",
      linkText: "two separate steps",
      stepsOutro: ":",
      step1: "The property description upon arrival",
      step2: "The property description upon departure",
      fastIntro: "Your property description is",
      fastLink: "super fast",
      fastOutro: "delivered by a:",
      bullet1: "Reliable and experienced expert",
      bullet2: "Correct and pre-signed prices",
      bullet3: "Delivered by mail or by post"
    },
    offerRequest: {
      title: "Request a Quote",
      labels: {
        name: "Name",
        email: "Email address",
        phone: "Phone number",
        propertyType: "Property type",
        location: "Location",
        surface: "Surface area (optional)",
        date: "Preferred date",
        notes: "Notes",
      },
      propertyOptions: {
        select: "Select property type",
        apartment: "Apartment",
        house: "House",
        commercial: "Commercial property",
      },
      disclaimer: "We will contact you as soon as possible after receiving your request.",
      buttons: {
        submit: "Submit",
        submitting: "Submitting...",
        cancel: "Cancel",
        close: "Close"
      },
      confirmationTitle: "Request Sent Successfully!",
      confirmationMessage: "Thank you for your request. We will get back to you as soon as possible."
    },
    pricing: {
      title: "Indicative prices for an entry & exit inspection report",
      subtitle: "Inspection costs are usually split ½ between tenant and landlord, unless agreed otherwise."
    },
    table: {
      propertyType: "Property Type",
      priceIncl: "Including 21% VAT + transport",
      priceExcl: "Price per party (excl. VAT)",
      option: "Option",
      contactForQuote: "Request a quote",
      rushFee: "extra for urgent requests on Sundays and public holidays!",
      reportSent: "The report will be sent by email to the respective parties.",
      byPost: "by post: extra surcharge for postage",
      byEmail: "by email: free"
    },
    property: {
      garage: "Garage*",
      studio: "Studio",
      apt1: "1-bedroom apartment",
      apt2: "2-bedroom apartment",
      apt3: "3-bedroom apartment",
      semiDetachedSmall: "(Semi-)detached house <300m2",
      semiDetachedLarge: "(Semi-)detached house >300m3",
      duplex: "Duplex apartment",
      bungalow: "Bungalow",
      villa: "Villa / Castle / Commercial building"
    },
    options: {
      furniture: "Inventory of loose furniture",
      furnitureNote: "applies to furnished property",
      household: "Inventory of small household items",
      householdNote: "e.g. towels, kitchenware, decorative items,…"
    },
    sections: {
      extraOptions: "Additional options"
    },
    _newStructure: {
      common: {
        companyName: "ISnv"
      }
    },
    cookieBanner: {
      message: "We use cookies to improve your experience. Read our",
      policyLink: "cookie policy",
      accept: "Accept",
      decline: "Decline"
    },
    cookiePolicy: {
      title: "Cookie Policy",
      lastUpdated: "Last updated",
      introduction: {
        title: "Introduction",
        content: "This cookie policy explains how IMMO SEBER NV uses cookies and similar technologies when you visit our website. By using our website, you consent to our use of cookies in accordance with this policy."
      },
      dataCollection: {
        title: "Data Collection",
        content: "When you use our website, we may collect the following personal data:",
        items: {
          name: "Your name",
          email: "Email address",
          message: "Message content from contact forms"
        }
      },
      dataUsage: {
        title: "How We Use Your Data",
        content: "The data we collect is used for the following purposes:",
        items: {
          contact: "To respond to your inquiries and provide services",
          analysis: "To analyze website usage and improve our services"
        }
      },
      cookies: {
        title: "Types of Cookies We Use",
        content: "We use different types of cookies on our website:",
        items: {
          functional: "Essential cookies",
          functionalDesc: "These are necessary for the website to function properly and cannot be switched off.",
          analytical: "Analytical cookies",
          analyticalDesc: "These help us understand how visitors interact with our website by collecting anonymous information."
        },
        browserSettings: "You can manage your cookie preferences through your browser settings."
      },
      rights: {
        title: "Your Rights",
        items: {
          access: "Right to access your personal data",
          correction: "Right to correct inaccurate data",
          deletion: "Right to request deletion of your data",
          objection: "Right to object to data processing"
        },
        contact: "To exercise these rights, please contact us using the details below."
      },
      dataSharing: {
        title: "Data Sharing",
        content: "We do not sell or share your personal data with third parties, except as required by law or to provide requested services."
      },
      retention: {
        title: "Data Retention",
        content: "We retain your personal data only for as long as necessary to fulfill the purposes for which it was collected, unless a longer retention period is required by law."
      },
      contact: {
        title: "Contact Us",
        content: "If you have any questions about our cookie policy or your personal data, please contact us at:",
        email: "Email",
        phone: "Phone"
      }
    },
    notFound: {
      title: "Page not found",
      description: "The page you're looking for doesn't exist or has been moved. Check the URL or go back to the homepage.",
      homeLink: "Go to homepage",
      pageTitle: "Page not found - 404",
      metaDescription: "The page you're looking for was not found"
    }
  },

nl: {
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
      inspectionRequest: "Plaatsbeschrijving aanvragen",
      inspectionRequestAlert: "Plaatsbeschrijving aangevraagd!",
      language: "EN"
    },
    header: {
      title: "Uw juridische zekerheid begint met een nauwkeurige plaatsbeschrijving",
      subtitle: "Een objectieve en gedetailleerde plaatsbeschrijving voorkomt discussies achteraf bij intrek en vertrek.",
      buttonText: "Gratis offerte aanvragen",
      alertMessage: "Plaatsbeschrijving aangevraagd!",
      buttonText1: "Onze diensten"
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
      title: "Voor elke fase in uw vastgoedproject",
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
      addressLabel: "IMMO SEBER NV",
      street: "Galgeveldstraat 88",
      city: "B-3293 Diest",
      country: "België",
      businessEmail: "Email",
      email: "immoseber@yahoo.com",
      businessPhone: "Nummer",
      phone: "+32 (0)470 08 60 73",
      businessKBO: "KBO",
      KBO: "BE 0437.088.532"
    },
    contactForm: {
      firstName: "Voornaam",
      lastName: "Achternaam",
      email: "Email",
      phone: "Telefoon",
      address: "Adres",
      subject: "Onderwerp",
      message: "Bericht",
      submitButton: "Verstuur je bericht",
      successMessage: "Bericht succesvol verzonden!",
      errorMessage: "Er is een fout opgetreden bij het verzenden: "
    },
    detailedServices: {
      items: [
        {
          title: "Plaatsbeschrijving – Wat doen wij precies?",
          subtitle: "Uw juridische zekerheid begint met een nauwkeurige plaatsbeschrijving.",
          content: "Een plaatsbeschrijving is een gedetailleerde inventaris van de staat van een woning of gebouw op het moment van huur- of verkoopoverdracht. Dit document beschermt zowel de huurder als de verhuurder bij conflicten over schade.",
          subtitleStyle: { maxWidth: '300px' }
        },
        {
          title: "Online vastgoed marketing – Meer bereik online",
          subtitle: "Van de fundering tot de verkoop: online bereik voor elk bouwproject.",
          content: "Wij zorgen voor professionele online promotie van vastgoedprojecten: websites, advertenties, sociale media en meer. Zichtbaarheid waar het telt.",
          subtitleStyle: { maxWidth: '300px' }
        }
      ]
    },
    detailedPlaceDescription: {
      title: "Wat is een plaatsbeschrijving?",
      intro: "Ontdek waarom dit document essentieel is bij de start van een huurcontract.",
      paragraphs: [
        "Bij de start van het huurcontract (ten laatste tijdens de 1e maand van de huurperiode) moet de huurder samen met de verhuurder een gedetailleerde plaatsbeschrijving of inventaris van het pand opmaken, dateren en tekenen.",
        "Het Burgerlijk Wetboek maakte de plaatsbeschrijving in september 2018 verplicht in alle gewesten van België. Sindsdien is dit document een bijlage bij het huurcontract.",
        "Een plaatsbeschrijving omschrijft de staat van een onroerend goed die opgesteld wordt voor de sleuteloverdracht.",
        "De plaatsbeschrijving kan best opgemaakt worden door een vastgoeddeskundige. Het is een wettelijk bewijs in het geval van een mogelijk conflict tussen partijen die het huurcontract ondertekenden."
      ],
      stepsIntro: "De plaatsbeschrijving moet in",
      linkText: "twee afzonderlijke stappen",
      stepsOutro: "worden opgesteld:",
      step1: "De plaatsbeschrijving bij aankomst",
      step2: "De plaatsbeschrijving bij vertrek",
      fastIntro: "Je plaatsbeschrijving is",
      fastLink: "supersnel",
      fastOutro: "afgeleverd door een:",
      bullet1: "Betrouwbare en ervaren deskundige",
      bullet2: "Correcte en vooraf getekende prijzen",
      bullet3: "Geleverd via mail of via post"
    },
    offerRequest: {
      title: "Offerte aanvragen",
      labels: {
        name: "Naam",
        email: "E-mailadres",
        phone: "Telefoonnummer",
        propertyType: "Type pand",
        location: "Locatie",
        surface: "Oppervlakte (optioneel)",
        date: "Gewenste datum",
        notes: "Opmerkingen",
      },
      propertyOptions: {
        select: "Selecteer type pand",
        apartment: "Appartement",
        house: "Huis",
        commercial: "Commercieel pand",
      },
      disclaimer: "We nemen zo spoedig mogelijk contact met je op na het ontvangen van je aanvraag.",
      buttons: {
        submit: "Verzenden",
        submitting: "Versturen...",
        cancel: "Annuleren",
        close: "Sluiten"
      },
      confirmationTitle: "Aanvraag succesvol verzonden!",
      confirmationMessage: "Bedankt voor je aanvraag. We nemen zo snel mogelijk contact met je op."
    },
    pricing: {
      title: "Richtprijzen van een plaatsbeschrijving In- & uittrede huur",
      subtitle: "Kosten plaatsbeschrijving wordt meestal ½ voor huurder of verhuurder verdeeld, tenzij anders is overeengekomen."
    },
    table: {
      propertyType: "Vastgoedtype",
      priceIncl: "Inclusief 21% BTW + transportkosten",
      priceExcl: "Prijs per partij (excl. BTW)",
      option: "Optie",
      contactForQuote: "Offerte aanvragen",
      rushFee: "extra voor spoed aanvragen op zon- en feestdagen!",
      reportSent: "Het rapport wordt per mail overgemaakt aan de respectievelijke partijen.",
      byPost: "per post een extra toelage van portkosten",
      byEmail: "per mail gratis"
    },
    property: {
      garage: "Garage*",
      studio: "Studio",
      apt1: "1-slaapkamerappartement",
      apt2: "2-slaapkamerappartement",
      apt3: "3-slaapkamerappartement",
      semiDetachedSmall: "(Half)open bebouwing <300m2",
      semiDetachedLarge: "(Half)open bebouwing >300m3",
      duplex: "Duplex appartement",
      bungalow: "Bungalow",
      villa: "Villa / Kasteel / bedrijfspand"
    },
    options: {
      furniture: "Inventarisatie van losstaande meubels",
      furnitureNote: "van toepassing op gemeubeld vastgoed",
      household: "Inventarisatie van kleine huishoudartikelen",
      householdNote: "vb. handdoeken, keukengerei, decoratiestukken,…"
    },
    sections: {
      extraOptions: "Bijkomende opties"
    },
    _newStructure: {
      common: {
        companyName: "ISnv"
      }
    },
    cookieBanner: {
      message: "We gebruiken cookies om je ervaring te verbeteren. Lees ons",
      policyLink: "cookiebeleid",
      accept: "Accepteren",
      decline: "Weigeren"
    },
    cookiePolicy: {
      title: "Cookiebeleid",
      lastUpdated: "Laatst bijgewerkt",
      introduction: {
        title: "Inleiding",
        content: "Dit cookiebeleid legt uit hoe IMMO SEBER NV cookies en soortgelijke technologieën gebruikt wanneer u onze website bezoekt. Door onze website te gebruiken, gaat u akkoord met ons gebruik van cookies in overeenstemming met dit beleid."
      },
      dataCollection: {
        title: "Gegevensverzameling",
        content: "Wanneer u onze website gebruikt, kunnen we de volgende persoonsgegevens verzamelen:",
        items: {
          name: "Uw naam",
          email: "E-mailadres",
          message: "Berichtinhoud van contactformulieren"
        }
      },
      dataUsage: {
        title: "Hoe wij uw gegevens gebruiken",
        content: "De gegevens die we verzamelen worden gebruikt voor de volgende doeleinden:",
        items: {
          contact: "Om te reageren op uw vragen en diensten te verlenen",
          analysis: "Om websitegebruik te analyseren en onze diensten te verbeteren"
        }
      },
      cookies: {
        title: "Soorten cookies die we gebruiken",
        content: "We gebruiken verschillende soorten cookies op onze website:",
        items: {
          functional: "Functionele cookies",
          functionalDesc: "Deze zijn noodzakelijk voor de goede werking van de website en kunnen niet worden uitgeschakeld.",
          analytical: "Analytische cookies",
          analyticalDesc: "Deze helpen ons te begrijpen hoe bezoekers met onze website omgaan door anonieme informatie te verzamelen."
        },
        browserSettings: "U kunt uw cookievoorkeuren beheren via uw browserinstellingen."
      },
      rights: {
        title: "Uw rechten",
        items: {
          access: "Recht op toegang tot uw persoonsgegevens",
          correction: "Recht op correctie van onjuiste gegevens",
          deletion: "Recht om verwijdering van uw gegevens te vragen",
          objection: "Recht om bezwaar te maken tegen gegevensverwerking"
        },
        contact: "Om deze rechten uit te oefenen, neem contact met ons op via onderstaande gegevens."
      },
      dataSharing: {
        title: "Gegevensdeling",
        content: "We verkopen of delen uw persoonsgegevens niet met derden, tenzij dit wettelijk verplicht is of nodig is om aangevraagde diensten te verlenen."
      },
      retention: {
        title: "Gegevensbewaring",
        content: "We bewaren uw persoonsgegevens alleen zolang als nodig is om de doeleinden te vervullen waarvoor ze zijn verzameld, tenzij een langere bewaartermijn wettelijk verplicht is."
      },
      contact: {
        title: "Contacteer ons",
        content: "Als u vragen heeft over ons cookiebeleid of uw persoonsgegevens, neem dan contact met ons op via:",
        email: "E-mail",
        phone: "Telefoon"
      }
    },
      notFound: {
        title: "Pagina niet gevonden",
            description: "De pagina die je zoekt bestaat niet of is verplaatst. Controleer de URL of ga terug naar de homepage.",
            homeLink: "Naar de homepage",
            pageTitle: "Pagina niet gevonden - 404",
            metaDescription: "De pagina die je zoekt is niet gevonden"
      }
    },
fr: {
    footer: {
      logoAlt: "Logo de l'entreprise",
      services: "Services",
      pricing: "Tarifs",
      contact: "Contact",
      social: {
        facebook: "Facebook",
        instagram: "Instagram",
        twitter: "Twitter",
        linkedin: "LinkedIn"
      },
      rightsReserved: "Tous droits réservés",
      builtBy: "Développé par {company} avec"
    },
    navbar: {
      logoAlt: "Logo de l'entreprise",
      services: "Services",
      pricing: "Tarifs",
      contact: "Contact",
      inspectionRequest: "Demander un état des lieux",
      inspectionRequestAlert: "État des lieux demandé !",
      language: "FR"
    },
    header: {
      title: "Votre sécurité juridique commence par un état des lieux précis",
      subtitle: "Un état des lieux objectif et détaillé évite les litiges ultérieurs lors de l'emménagement et du départ.",
      buttonText: "Demander un devis gratuit",
      alertMessage: "État des lieux demandé !",
      buttonText1: "Nos services"
    },
    introText: {
      content: "Vous envisagez de louer ou de mettre en location ? Alors un état des lieux est requis : une représentation écrite précise de l'état de la maison ou de l'appartement. Ceci est obligatoire pour les biens en location, alors que c'est facultatif pour les travaux de construction ou la vente d'un bien."
    },
    placeDescription: {
      titleBeforeLink: "L'importance d'un état des lieux pour",
      linkText: "la location et les travaux",
      paragraph1: "Un état des lieux est obligatoire pour tous les contrats de location établis depuis le 18 mai 2007, à l'exception des baux agricoles et ruraux.",
      paragraph2: "Une description détaillée du bien locatif indique - au début et à la fin du contrat de location - qui est responsable des éventuels dommages et qui devra indemniser.",
      paragraph3: "L'état des lieux opposable vous offre, en tant que propriétaire mais aussi locataire, une protection sur l'état du bien. Les éventuels défauts peuvent être révélés avant ou pendant la durée du bail.",
      paragraph4: "Lors de l'établissement de l'état des lieux, le propriétaire et le locataire ou un représentant doivent être présents. Ils doivent également être signés par les deux parties. Les coûts peuvent être convenus entre le propriétaire et le locataire.",
      paragraph5: "Lors de l'enregistrement du contrat de location, l'état des lieux doit y être joint.",
      paragraph6: "Toutes les modifications apportées au bien peuvent être consignées dans un 'avenant' qui est ensuite ajouté à l'état des lieux.",
      paragraph7: "À la fin du contrat de location, votre bien doit être dans l'état où il se trouvait au début du contrat."
    },
    services: {
      title: "Pour chaque phase de votre projet immobilier",
      description: "États des lieux et marketing immobilier en ligne pour les promoteurs",
      items: {
        rental: {
          title: "État des lieux locatif",
          alt: "Clés pour logement locatif"
        },
        construction: {
          title: "État des lieux de travaux",
          alt: "Superviseur de chantier"
        },
        marketing: {
          title: "Marketing immobilier en ligne",
          alt: "Plans immobiliers"
        }
      }
    },
    quote: {
      customTitle: "État des lieux sur mesure - rapide et précis.",
      subtitle: "Curieux des coûts ? Demandez un devis gratuit maintenant !",
      buttonText: "Demander un devis gratuit"
    },
    contact: {
      title: "Discuter de votre prochain projet ?",
      subtitle: "Remplissez le formulaire ou appelez-nous pour une consultation gratuite.",
      addressLabel: "IMMO SEBER NV",
      street: "Galgeveldstraat 88",
      city: "B-3293 Diest",
      country: "Belgique",
      businessEmail: "E-mail",
      email: "immoseber@yahoo.com",
      businessPhone: "Numéro",
      phone: "+32 (0)470 08 60 73",
      businessKBO: "KBO",
      KBO: "BE 0437.088.532"
    },
    contactForm: {
      firstName: "Prénom",
      lastName: "Nom",
      email: "E-mail",
      phone: "Téléphone",
      address: "Adresse",
      subject: "Sujet",
      message: "Message",
      submitButton: "Envoyer votre message",
      successMessage: "Message envoyé avec succès !",
      errorMessage: "Une erreur est survenue lors de l'envoi : "
    },
    detailedServices: {
      items: [
        {
          title: "État des lieux - Que faisons-nous exactement ?",
          subtitle: "Votre sécurité juridique commence par un état des lieux précis.",
          content: "Un état des lieux est un inventaire détaillé de l'état d'une maison ou d'un bâtiment au moment de la location ou de la vente. Ce document protège à la fois le locataire et le propriétaire en cas de litige concernant des dommages.",
          subtitleStyle: { maxWidth: '300px' }
        },
        {
          title: "Marketing immobilier en ligne - Plus de portée en ligne",
          subtitle: "Des fondations à la vente : portée en ligne pour chaque projet de construction.",
          content: "Nous assurons la promotion professionnelle en ligne de projets immobiliers : sites web, publicités, réseaux sociaux et plus encore. Visibilité là où ça compte.",
          subtitleStyle: { maxWidth: '300px' }
        }
      ]
    },
    detailedPlaceDescription: {
      title: "Qu'est-ce qu'un état des lieux ?",
      intro: "Découvrez pourquoi ce document est essentiel au début d'un contrat de location.",
      paragraphs: [
        "Au début du contrat de location (au plus tard pendant le 1er mois de la période de location), le locataire doit établir, dater et signer un état des lieux détaillé ou un inventaire du bien avec le propriétaire.",
        "Le Code civil a rendu l'état des lieux obligatoire dans toutes les régions de Belgique en septembre 2018. Depuis lors, ce document est une annexe au contrat de location.",
        "Un état des lieux décrit l'état d'un bien immobilier qui est établi avant la remise des clés.",
        "L'état des lieux est mieux établi par un expert immobilier. C'est une preuve légale en cas de conflit possible entre les parties ayant signé le contrat de location."
      ],
      stepsIntro: "L'état des lieux doit être établi en",
      linkText: "deux étapes distinctes",
      stepsOutro: ":",
      step1: "L'état des lieux à l'entrée",
      step2: "L'état des lieux à la sortie",
      fastIntro: "Votre état des lieux est",
      fastLink: "super rapide",
      fastOutro: "livré par un:",
      bullet1: "Expert fiable et expérimenté",
      bullet2: "Prix corrects et pré-signés",
      bullet3: "Livré par courriel ou par courrier"
    },
    offerRequest: {
      title: "Demande de devis",
      labels: {
        name: "Nom",
        email: "Adresse e-mail",
        phone: "Numéro de téléphone",
        propertyType: "Type de bien",
        location: "Localisation",
        surface: "Surface (optionnelle)",
        date: "Date souhaitée",
        notes: "Remarques",
      },
      propertyOptions: {
        select: "Sélectionnez un type de bien",
        apartment: "Appartement",
        house: "Maison",
        commercial: "Bien commercial",
      },
      disclaimer: "Nous vous contacterons dès que possible après réception de votre demande.",
      buttons: {
        submit: "Envoyer",
        submitting: "Envoi en cours...",
        cancel: "Annuler",
        close: "Fermer"
      },
      confirmationTitle: "Demande envoyée avec succès !",
      confirmationMessage: "Merci pour votre demande. Nous vous contacterons dans les plus brefs délais."
    },
    pricing: {
      title: "Prix indicatifs pour un état des lieux d'entrée et de sortie",
      subtitle: "Les frais d'état des lieux sont généralement partagés ½ entre le locataire et le propriétaire, sauf accord contraire."
    },
    table: {
      propertyType: "Type de bien",
      priceIncl: "TVA 21% incluse + frais de transport",
      priceExcl: "Prix par partie (hors TVA)",
      option: "Option",
      contactForQuote: "Demander une offre",
      rushFee: "supplément pour demande urgente les dimanches et jours fériés!",
      reportSent: "Le rapport est envoyé par e-mail aux parties concernées.",
      byPost: "par la poste : frais supplémentaires",
      byEmail: "par e-mail : gratuit"
    },
    property: {
      garage: "Garage*",
      studio: "Studio",
      apt1: "Appartement 1 chambre",
      apt2: "Appartement 2 chambres",
      apt3: "Appartement 3 chambres",
      semiDetachedSmall: "Maison (semi-)ouverte <300m2",
      semiDetachedLarge: "Maison (semi-)ouverte >300m3",
      duplex: "Appartement duplex",
      bungalow: "Bungalow",
      villa: "Villa / Château / Bâtiment commercial"
    },
    options: {
      furniture: "Inventaire du mobilier",
      furnitureNote: "applicable aux biens meublés",
      household: "Inventaire des petits articles ménagers",
      householdNote: "ex. serviettes, ustensiles de cuisine, objets décoratifs,…"
    },
    sections: {
      extraOptions: "Options supplémentaires"
    },
    _newStructure: {
      common: {
        companyName: "ISnv"
      }
    },
    cookieBanner: {
      message: "Nous utilisons des cookies pour améliorer votre expérience. Lisez notre",
      policyLink: "politique de cookies",
      accept: "Accepter",
      decline: "Refuser"
    },
    cookiePolicy: {
      title: "Politique relative aux cookies",
      lastUpdated: "Dernière mise à jour",
      introduction: {
        title: "Introduction",
        content: "Cette politique relative aux cookies explique comment IMMO SEBER NV utilise les cookies et technologies similaires lorsque vous visitez notre site web. En utilisant notre site web, vous consentez à notre utilisation des cookies conformément à cette politique."
      },
      dataCollection: {
        title: "Collecte de données",
        content: "Lorsque vous utilisez notre site web, nous pouvons collecter les données personnelles suivantes:",
        items: {
          name: "Votre nom",
          email: "Adresse e-mail",
          message: "Contenu des messages des formulaires de contact"
        }
      },
      dataUsage: {
        title: "Comment nous utilisons vos données",
        content: "Les données que nous collectons sont utilisées aux fins suivantes:",
        items: {
          contact: "Pour répondre à vos demandes et fournir des services",
          analysis: "Pour analyser l'utilisation du site web et améliorer nos services"
        }
      },
      cookies: {
        title: "Types de cookies que nous utilisons",
        content: "Nous utilisons différents types de cookies sur notre site web:",
        items: {
          functional: "Cookies essentiels",
          functionalDesc: "Ils sont nécessaires au bon fonctionnement du site web et ne peuvent pas être désactivés.",
          analytical: "Cookies analytiques",
          analyticalDesc: "Ils nous aident à comprendre comment les visiteurs interagissent avec notre site web en recueillant des informations anonymes."
        },
        browserSettings: "Vous pouvez gérer vos préférences en matière de cookies via les paramètres de votre navigateur."
      },
      rights: {
        title: "Vos droits",
        items: {
          access: "Droit d'accès à vos données personnelles",
          correction: "Droit de rectification des données inexactes",
          deletion: "Droit de demander la suppression de vos données",
          objection: "Droit de s'opposer au traitement des données"
        },
        contact: "Pour exercer ces droits, veuillez nous contacter en utilisant les coordonnées ci-dessous."
      },
      dataSharing: {
        title: "Partage de données",
        content: "Nous ne vendons ni ne partageons vos données personnelles avec des tiers, sauf si la loi l'exige ou pour fournir les services demandés."
      },
      retention: {
        title: "Conservation des données",
        content: "Nous conservons vos données personnelles uniquement aussi longtemps que nécessaire pour remplir les finalités pour lesquelles elles ont été collectées, sauf si une période de conservation plus longue est requise par la loi."
      },
      contact: {
        title: "Contactez-nous",
        content: "Si vous avez des questions sur notre politique relative aux cookies ou vos données personnelles, veuillez nous contacter à:",
        email: "E-mail",
        phone: "Téléphone"
      }
    },
      notFound: {
        title: "Page introuvable",
        description: "La page que vous recherchez n'existe pas ou a été déplacée. Vérifiez l'URL ou retournez à la page d'accueil.",
        homeLink: "Retour à la page d'accueil",
        pageTitle: "Page introuvable - 404",
        metaDescription: "La page que vous recherchez est introuvable"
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
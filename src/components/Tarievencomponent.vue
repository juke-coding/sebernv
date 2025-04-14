<template>
    <div class="pricing-component">
        <div class="pricing-header">
            <h1 class="pricing-title">{{ $t('pricing.title') }}</h1>
            <p class="pricing-subtitle">{{ $t('pricing.subtitle') }}</p>
        </div>
        
        <div class="pricing-tables">
            <!-- Main Pricing Table -->
            <div class="pricing-table-section">
                <table class="pricing-table">
                    <thead>
                        <tr>
                            <th class="table-header">{{ $t('pricing.propertyType') }}</th>
                            <th class="table-header">{{ $t('pricing.priceExclVat') }}</th>
                            <th class="table-header">{{ $t('pricing.priceInclVat') }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="table-row">
                            <td class="table-data" :data-label="$t('pricing.propertyType')">{{ $t('pricing.garage') }}</td>
                            <td class="table-data" :data-label="$t('pricing.priceExclVat')">€ 75</td>
                            <td class="table-data" :data-label="$t('pricing.priceInclVat')">€ 90,75</td>
                        </tr>
                        <tr class="table-row">
                            <td class="table-data" :data-label="$t('pricing.propertyType')">{{ $t('pricing.studio') }}</td>
                            <td class="table-data" :data-label="$t('pricing.priceExclVat')">€ 145</td>
                            <td class="table-data" :data-label="$t('pricing.priceInclVat')">€ 175,45</td>
                        </tr>
                        <tr class="table-row">
                            <td class="table-data" :data-label="$t('pricing.propertyType')">{{ $t('pricing.oneBedroom') }}</td>
                            <td class="table-data" :data-label="$t('pricing.priceExclVat')">€ 165</td>
                            <td class="table-data" :data-label="$t('pricing.priceInclVat')">€ 199,65</td>
                        </tr>
                        <tr class="table-row">
                            <td class="table-data" :data-label="$t('pricing.propertyType')">{{ $t('pricing.twoBedroom') }}</td>
                            <td class="table-data" :data-label="$t('pricing.priceExclVat')">€ 180</td>
                            <td class="table-data" :data-label="$t('pricing.priceInclVat')">€ 217,80</td>
                        </tr>
                        <tr class="table-row">
                            <td class="table-data" :data-label="$t('pricing.propertyType')">{{ $t('pricing.threeBedroom') }}</td>
                            <td class="table-data" :data-label="$t('pricing.priceExclVat')">€ 195</td>
                            <td class="table-data" :data-label="$t('pricing.priceInclVat')">€ 235,95</td>
                        </tr>
                        <tr class="table-row">
                            <td class="table-data" :data-label="$t('pricing.propertyType')">{{ $t('pricing.fourBedroom') }}</td>
                            <td class="table-data" :data-label="$t('pricing.priceExclVat')">€ 200</td>
                            <td class="table-data" :data-label="$t('pricing.priceInclVat')">€ 242</td>
                        </tr>
                        <tr class="table-row">
                            <td class="table-data" :data-label="$t('pricing.propertyType')">{{ $t('pricing.duplex') }}</td>
                            <td class="table-data" :data-label="$t('pricing.priceExclVat')">€ 200</td>
                            <td class="table-data" :data-label="$t('pricing.priceInclVat')">€ 242</td>
                        </tr>
                        <tr class="table-row">
                            <td class="table-data" :data-label="$t('pricing.propertyType')">{{ $t('pricing.rowHouse') }}</td>
                            <td class="table-data" :data-label="$t('pricing.priceExclVat')">€ 210</td>
                            <td class="table-data" :data-label="$t('pricing.priceInclVat')">€ 254,10</td>
                        </tr>
                        <tr class="table-row">
                            <td class="table-data" :data-label="$t('pricing.propertyType')">{{ $t('pricing.semiDetached') }}</td>
                            <td class="table-data" :data-label="$t('pricing.priceExclVat')">€ 220</td>
                            <td class="table-data" :data-label="$t('pricing.priceInclVat')">€ 266,20</td>
                        </tr>
                        <tr class="table-row">
                            <td class="table-data" :data-label="$t('pricing.propertyType')">{{ $t('pricing.bungalow') }}</td>
                            <td class="table-data" :data-label="$t('pricing.priceExclVat')">€ 220</td>
                            <td class="table-data" :data-label="$t('pricing.priceInclVat')">€ 266,20</td>
                        </tr>
                        <tr class="table-row">
                            <td class="table-data" :data-label="$t('pricing.propertyType')">{{ $t('pricing.detachedHouse') }}</td>
                            <td class="table-data" :data-label="$t('pricing.priceExclVat')">€ 225</td>
                            <td class="table-data" :data-label="$t('pricing.priceInclVat')">€ 272,25</td>
                        </tr>
                        <tr class="table-row">
                            <td class="table-data" :data-label="$t('pricing.propertyType')">{{ $t('pricing.commercial') }}</td>
                            <td class="table-data" colspan="2" :data-label="$t('pricing.quote')">{{ $t('pricing.contactForQuote') }}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
  
            <!-- Extra Options Table -->
            <div class="pricing-table-section">
                <h2 class="section-title">{{ $t('pricing.extraOptions') }}</h2>
                <table class="pricing-table">
                    <thead>
                        <tr>
                            <th class="table-header">{{ $t('pricing.option') }}</th>
                            <th class="table-header">{{ $t('pricing.priceExclVat') }}</th>
                            <th class="table-header">{{ $t('pricing.priceInclVat') }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="table-row">
                            <td class="table-data" :data-label="$t('pricing.option')">{{ $t('pricing.extraBathroom') }}</td>
                            <td class="table-data" :data-label="$t('pricing.priceExclVat')">€ 15</td>
                            <td class="table-data" :data-label="$t('pricing.priceInclVat')">€ 18,15</td>
                        </tr>
                        <tr class="table-row">
                            <td class="table-data" :data-label="$t('pricing.option')">{{ $t('pricing.furnitureInventory') }}</td>
                            <td class="table-data" :data-label="$t('pricing.priceExclVat')">€ 30</td>
                            <td class="table-data" :data-label="$t('pricing.priceInclVat')">€ 36,30</td>
                        </tr>
                        <tr class="table-row">
                            <td class="table-data" :data-label="$t('pricing.option')">{{ $t('pricing.householdItems') }}</td>
                            <td class="table-data" :data-label="$t('pricing.priceExclVat')">€ 30</td>
                            <td class="table-data" :data-label="$t('pricing.priceInclVat')">€ 36,30</td>
                        </tr>
                        <tr class="table-row">
                            <td class="table-data" :data-label="$t('pricing.option')">{{ $t('pricing.combinedInventory') }}</td>
                            <td class="table-data" :data-label="$t('pricing.priceExclVat')">€ 60</td>
                            <td class="table-data" :data-label="$t('pricing.priceInclVat')">€ 72,60</td>
                        </tr>
                        <tr class="table-row">
                            <td class="table-data" :data-label="$t('pricing.option')">{{ $t('pricing.leaseRegistration') }}</td>
                            <td class="table-data" :data-label="$t('pricing.priceExclVat')">€ 0,00</td>
                            <td class="table-data" :data-label="$t('pricing.priceInclVat')">{{ $t('pricing.included') }}</td>
                        </tr>
                        <tr class="table-row">
                            <td class="table-data" :data-label="$t('pricing.option')">{{ $t('pricing.garageIncluded') }}</td>
                            <td class="table-data" :data-label="$t('pricing.priceExclVat')">€ 15</td>
                            <td class="table-data" :data-label="$t('pricing.priceInclVat')">€ 18,15</td>
                        </tr>
                    </tbody>
                </table>
            </div>
  
            <!-- Smoke Detectors Table -->
            <div class="pricing-table-section">
                <h2 class="section-title">{{ $t('pricing.smokeDetectors') }}</h2>
                <table class="pricing-table">
                    <thead>
                        <tr>
                            <th class="table-header">{{ $t('pricing.numberOfDetectors') }}</th>
                            <th class="table-header">{{ $t('pricing.priceExclVat') }}</th>
                            <th class="table-header">{{ $t('pricing.priceInclVat') }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="table-row">
                            <td class="table-data" :data-label="$t('pricing.numberOfDetectors')">1</td>
                            <td class="table-data" :data-label="$t('pricing.priceExclVat')">€ 25</td>
                            <td class="table-data" :data-label="$t('pricing.priceInclVat')">€ 30,25</td>
                        </tr>
                        <tr class="table-row">
                            <td class="table-data" :data-label="$t('pricing.numberOfDetectors')">2</td>
                            <td class="table-data" :data-label="$t('pricing.priceExclVat')">€ 45</td>
                            <td class="table-data" :data-label="$t('pricing.priceInclVat')">€ 54,45</td>
                        </tr>
                        <tr class="table-row">
                            <td class="table-data" :data-label="$t('pricing.numberOfDetectors')">3</td>
                            <td class="table-data" :data-label="$t('pricing.priceExclVat')">€ 65</td>
                            <td class="table-data" :data-label="$t('pricing.priceInclVat')">€ 78,65</td>
                        </tr>
                        <tr class="table-row">
                            <td class="table-data" :data-label="$t('pricing.numberOfDetectors')">4</td>
                            <td class="table-data" :data-label="$t('pricing.priceExclVat')">€ 85</td>
                            <td class="table-data" :data-label="$t('pricing.priceInclVat')">€ 102,85</td>
                        </tr>
                    </tbody>
                </table>
            </div>
  
            <!-- Shipping Table -->
            <div class="pricing-table-section">
                <h2 class="section-title">{{ $t('pricing.shipping') }}</h2>
                <table class="pricing-table">
                    <thead>
                        <tr>
                            <th class="table-header">{{ $t('pricing.documentType') }}</th>
                            <th class="table-header">{{ $t('pricing.priceExclVat') }}</th>
                            <th class="table-header">{{ $t('pricing.priceInclVat') }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="table-row">
                            <td class="table-data" :data-label="$t('pricing.documentType')">{{ $t('pricing.a4BlackWhite') }}</td>
                            <td class="table-data" :data-label="$t('pricing.priceExclVat')">€ 0,27</td>
                            <td class="table-data" :data-label="$t('pricing.priceInclVat')">€ 0,33</td>
                        </tr>
                        <tr class="table-row">
                            <td class="table-data" :data-label="$t('pricing.documentType')">{{ $t('pricing.a4Color') }}</td>
                            <td class="table-data" :data-label="$t('pricing.priceExclVat')">€ 0,39</td>
                            <td class="table-data" :data-label="$t('pricing.priceInclVat')">€ 0,47</td>
                        </tr>
                        <tr class="table-row">
                            <td class="table-data" :data-label="$t('pricing.documentType')">{{ $t('pricing.colorEnvelope') }}</td>
                            <td class="table-data" :data-label="$t('pricing.priceExclVat')">€ 0,42</td>
                            <td class="table-data" :data-label="$t('pricing.priceInclVat')">€ 0,51</td>
                        </tr>
                        <tr class="table-row">
                            <td class="table-data" :data-label="$t('pricing.documentType')">{{ $t('pricing.largeEnvelope') }}</td>
                            <td class="table-data" :data-label="$t('pricing.priceExclVat')">€ 0,56</td>
                            <td class="table-data" :data-label="$t('pricing.priceInclVat')">€ 0,68</td>
                        </tr>
                        <tr class="table-row">
                            <td class="table-data" :data-label="$t('pricing.documentType')">{{ $t('pricing.registeredLetter') }}</td>
                            <td class="table-data" :data-label="$t('pricing.priceExclVat')">€ 17,50</td>
                            <td class="table-data" :data-label="$t('pricing.priceInclVat')">€ 21,18</td>
                        </tr>
                        <tr class="table-row">
                            <td class="table-data" :data-label="$t('pricing.documentType')">{{ $t('pricing.regularLetter') }}</td>
                            <td class="table-data" :data-label="$t('pricing.priceExclVat')">€ 1,45</td>
                            <td class="table-data" :data-label="$t('pricing.priceInclVat')">€ 1,75</td>
                        </tr>
                    </tbody>
                </table>
            </div>
  
            <!-- Example Prices Table -->
            <div class="pricing-table-section">
                <h2 class="section-title">{{ $t('pricing.examplePrices') }}</h2>
                <table class="pricing-table">
                    <thead>
                        <tr>
                            <th class="table-header">{{ $t('pricing.descriptionType') }}</th>
                            <th class="table-header">{{ $t('pricing.tenantExclVat') }}</th>
                            <th class="table-header">{{ $t('pricing.tenantInclVat') }}</th>
                            <th class="table-header">{{ $t('pricing.ownerExclVat') }}</th>
                            <th class="table-header">{{ $t('pricing.ownerInclVat') }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="table-row">
                            <td class="table-data" :data-label="$t('pricing.descriptionType')">{{ $t('pricing.entry') }}</td>
                            <td class="table-data" :data-label="$t('pricing.tenantExclVat')">€ 145</td>
                            <td class="table-data" :data-label="$t('pricing.tenantInclVat')">€ 175,45</td>
                            <td class="table-data" :data-label="$t('pricing.ownerExclVat')">€ 145</td>
                            <td class="table-data" :data-label="$t('pricing.ownerInclVat')">€ 175,45</td>
                        </tr>
                        <tr class="table-row">
                            <td class="table-data" :data-label="$t('pricing.descriptionType')">{{ $t('pricing.exit') }}</td>
                            <td class="table-data" :data-label="$t('pricing.tenantExclVat')">€ 145</td>
                            <td class="table-data" :data-label="$t('pricing.tenantInclVat')">€ 175,45</td>
                            <td class="table-data" :data-label="$t('pricing.ownerExclVat')">€ 145</td>
                            <td class="table-data" :data-label="$t('pricing.ownerInclVat')">€ 175,45</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
  </template>
  
  <script>
  export default {
    name: "PricingComponent"
  };
  </script>
  
  <style>
  /* (Dezelfde CSS als voorheen blijft ongewijzigd) */
  .pricing-component {
    max-width: 1200px;
    margin: 0 auto;
    padding: 2rem;
    font-family: Arial, sans-serif;
    color: #333;
  }
  
  .pricing-header {
    text-align: center;
    margin-bottom: 3rem;
  }
  
  .pricing-title {
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
    color: #222;
  }
  
  .pricing-subtitle {
    font-size: 1.2rem;
    color: #666;
  }
  
  .pricing-tables {
    display: flex;
    flex-direction: column;
    gap: 3rem;
  }
  
  .pricing-table-section {
    margin-bottom: 2.5rem;
  }
  
  .section-title {
    font-size: 1.5rem;
    color: #333;
    margin-bottom: 1.5rem;
    text-align: center;
    padding-bottom: 0.5rem;
    border-bottom: 1px solid #eee;
  }
  
  .pricing-table {
    width: 100%;
    border-collapse: collapse;
    margin: 0 auto;
    box-shadow: 0 2px 3px rgba(0,0,0,0.1);
    background-color: white;
  }
  
  .table-header {
    background-color: #f5f5f5;
    color: #333;
    font-weight: 600;
    padding: 1rem 1.5rem;
    text-align: left;
    border: 1px solid #e0e0e0;
  }
  
  .table-row {
    transition: background-color 0.2s;
  }
  
  .table-row:hover {
    background-color: #f9f9f9;
  }
  
  .table-data {
    padding: 1rem 1.5rem;
    border: 1px solid #e0e0e0;
    text-align: left;
    background-color: white;
  }
  
  /* Responsive styles */
  @media screen and (max-width: 768px) {
    .pricing-component {
      padding: 1rem;
    }
    
    .pricing-title {
      font-size: 2rem;
    }
    
    .pricing-subtitle {
      font-size: 1rem;
    }
    
    .pricing-table {
      border: 0;
      box-shadow: none;
    }
    
    .pricing-table thead {
      display: none;
    }
    
    .pricing-table .table-row {
      display: block;
      margin-bottom: 1.5rem;
      border: 1px solid #e0e0e0;
      border-radius: 4px;
      padding: 0;
    }
    
    .pricing-table .table-data {
      display: flex;
      justify-content: space-between;
      align-items: center;
      text-align: right;
      padding-left: 50%;
      position: relative;
      border-bottom: 1px solid #eee;
    }
    
    .pricing-table .table-data::before {
      content: attr(data-label);
      position: absolute;
      left: 1rem;
      width: 45%;
      padding-right: 1rem;
      font-weight: bold;
      text-align: left;
      color: #555;
    }
    
    .pricing-table .table-data:last-child {
      border-bottom: 0;
    }
    
    .section-title {
      font-size: 1.3rem;
      text-align: left;
      margin-left: 0.5rem;
    }
  }
  </style>
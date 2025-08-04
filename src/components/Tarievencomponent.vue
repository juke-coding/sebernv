<template>
  <div class="pricing-wrapper">
    <h1 class="pricing-title">{{ $t('pricing.title') }}</h1>
    <p class="pricing-subtitle">{{ $t('pricing.subtitle') }}</p>

    <div class="table-section">
      <table class="pricing-table">
        <thead>
        <tr>
          <th class="table-header1">{{ $t('table.propertyType') }}</th>
          <th class="table-header1">{{ $t('table.priceIncl') }}</th>
        </tr>
        </thead>
        <tbody>
        <tr>
          <td class="table-data">{{ $t('property.garage') }}</td>
          <td class="table-data">€92</td>
        </tr>
        <tr>
          <td class="table-data">{{ $t('property.studio') }}</td>
          <td class="table-data">€330</td>
        </tr>
        <tr>
          <td class="table-data">{{ $t('property.apt1') }}</td>
          <td class="table-data">€355</td>
        </tr>
        <tr>
          <td class="table-data">{{ $t('property.apt2') }}</td>
          <td class="table-data">€400</td>
        </tr>
        <tr>
          <td class="table-data">{{ $t('property.apt3') }}</td>
          <td class="table-data">€435</td>
        </tr>
        <tr>
          <td class="table-data">{{ $t('property.semiDetachedSmall') }}</td>
          <td class="table-data">€490</td>
        </tr>
        <tr>
          <td class="table-data">{{ $t('property.semiDetachedLarge') }}</td>
          <td class="table-data">€550</td>
        </tr>
        <tr>
          <td class="table-data">{{ $t('property.duplex') }}</td>
          <td class="table-data">€200</td>
        </tr>
        <tr>
          <td class="table-data">{{ $t('property.bungalow') }}</td>
          <td class="table-data">€220</td>
        </tr>
        <tr>
          <td class="table-data">{{ $t('property.villa') }}</td>
          <td class="table-data">{{ $t('table.contactForQuote') }}</td>
        </tr>
        </tbody>
      </table>
      <p class="pricing-note">50€ {{ $t('table.rushFee') }}</p>
    </div>

    <h2 class="section-title">{{ $t('sections.extraOptions') }}</h2>
    <table class="pricing-table">
      <thead>
      <tr>
        <th class="table-header1">{{ $t('table.option') }}</th>
        <th class="table-header1">{{ $t('table.priceExcl') }}</th>
      </tr>
      </thead>
      <tbody>
      <tr>
        <td class="table-data">
          {{ $t('options.furniture') }}<br />
          <small>({{ $t('options.furnitureNote') }})</small>
        </td>
        <td class="table-data">€60</td>
      </tr>
      <tr>
        <td class="table-data">
          {{ $t('options.household') }}<br />
          <small>({{ $t('options.householdNote') }})</small>
        </td>
        <td class="table-data">€60</td>
      </tr>
      </tbody>
    </table>

    <div class="footer-note">
      <p>{{ $t('table.reportSent') }}</p>
      <ul>
        <li>{{ $t('table.byPost') }}</li>
        <li>{{ $t('table.byEmail') }}</li>
      </ul>
    </div>
  </div>
</template>


<script setup>

</script>

<style scoped>
.pricing-wrapper {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  background: #fff;
}

.pricing-title {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.pricing-subtitle {
  color: #666;
  margin-bottom: 1.5rem;
  font-size: 1rem;
}

.table-section {
  margin-bottom: 2rem;
}

.pricing-table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 1.5rem;
}

.table-header {
  background-color: #687BE4;
  font-weight: bold;
  padding: 12px;
  border: 1px solid #ddd;
  text-align: left;
}

.table-header1 {
  background-color: #687BE4;
  font-weight: bold;
  padding: 12px;
  border: 1px solid #ddd;
  text-align: left;
  color: white;
}

.table-data {
  padding: 12px;
  border: 1px solid #ddd;
}

.section-title {
  font-size: 1.5rem;
  font-weight: bold;
  margin-top: 2rem;
  margin-bottom: 1rem;
}

.pricing-note {
  font-style: italic;
  color: #444;
  font-size: 0.95rem;
}

.footer-note {
  font-size: 0.95rem;
  color: #444;
  margin-top: 2rem;
}

.footer-note ul {
  margin: 0.5rem 0 0 1.2rem;
  padding: 0;
  list-style-type: disc;
}
</style>

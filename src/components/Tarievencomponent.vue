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
  text-align: center;
}

.pricing-subtitle {
  color: #666;
  margin-bottom: 1.5rem;
  font-size: 1rem;
  text-align: center;
}

.table-section {
  margin-bottom: 2rem;
}

.pricing-table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  overflow: hidden;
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
  transition: background-color 0.2s ease;
}

.table-data:hover {
  background-color: #f8f9fa;
}

.section-title {
  font-size: 1.5rem;
  font-weight: bold;
  margin-top: 2rem;
  margin-bottom: 1rem;
  text-align: center;
}

.pricing-note {
  font-style: italic;
  color: #444;
  font-size: 0.95rem;
  text-align: center;
  margin-top: 1rem;
}

.footer-note {
  font-size: 0.95rem;
  color: #444;
  margin-top: 2rem;
  text-align: center;
}

.footer-note ul {
  margin: 0.5rem 0 0 1.2rem;
  padding: 0;
  list-style-type: disc;
  text-align: left;
  display: inline-block;
}

/* Responsieve aanpassingen voor grote schermen */
@media (min-width: 1200px) {
  .pricing-wrapper {
    max-width: 1050px;
    padding: 2.2rem;
  }

  .pricing-title {
    font-size: 2.1rem;
    margin-bottom: 0.7rem;
  }

  .pricing-subtitle {
    font-size: 1.05rem;
    margin-bottom: 1.8rem;
  }

  .table-section {
    margin-bottom: 2.2rem;
  }

  .table-header1 {
    padding: 13px;
    font-size: 1.05rem;
  }

  .table-data {
    padding: 13px;
    font-size: 0.98rem;
  }

  .section-title {
    font-size: 1.6rem;
    margin-top: 2.2rem;
    margin-bottom: 1.3rem;
  }

  .pricing-note {
    font-size: 0.98rem;
  }

  .footer-note {
    font-size: 0.98rem;
    margin-top: 2.2rem;
  }
}

@media (min-width: 1400px) {
  .pricing-wrapper {
    max-width: 1150px;
    padding: 2.5rem;
  }

  .pricing-title {
    font-size: 2.2rem;
    margin-bottom: 0.8rem;
  }

  .pricing-subtitle {
    font-size: 1.08rem;
    margin-bottom: 2rem;
  }

  .table-section {
    margin-bottom: 2.5rem;
  }

  .table-header1 {
    padding: 15px;
    font-size: 1.08rem;
  }

  .table-data {
    padding: 15px;
    font-size: 1rem;
  }

  .section-title {
    font-size: 1.65rem;
    margin-top: 2.5rem;
    margin-bottom: 1.5rem;
  }

  .pricing-note {
    font-size: 1rem;
  }

  .footer-note {
    font-size: 1rem;
    margin-top: 2.5rem;
  }
}

@media (min-width: 1600px) {
  .pricing-wrapper {
    max-width: 1250px;
    padding: 2.8rem;
  }

  .pricing-title {
    font-size: 2.3rem;
    margin-bottom: 0.9rem;
  }

  .pricing-subtitle {
    font-size: 1.1rem;
    margin-bottom: 2.2rem;
  }

  .table-section {
    margin-bottom: 2.8rem;
  }

  .table-header1 {
    padding: 16px;
    font-size: 1.1rem;
  }

  .table-data {
    padding: 16px;
    font-size: 1.02rem;
  }

  .section-title {
    font-size: 1.7rem;
    margin-top: 2.8rem;
    margin-bottom: 1.6rem;
  }

  .pricing-note {
    font-size: 1.02rem;
  }

  .footer-note {
    font-size: 1.02rem;
    margin-top: 2.8rem;
  }
}

@media (min-width: 1800px) {
  .pricing-wrapper {
    max-width: 1350px;
    padding: 3rem;
  }

  .pricing-title {
    font-size: 2.4rem;
    margin-bottom: 1rem;
  }

  .pricing-subtitle {
    font-size: 1.12rem;
    margin-bottom: 2.5rem;
  }

  .table-section {
    margin-bottom: 3rem;
  }

  .table-header1 {
    padding: 18px;
    font-size: 1.12rem;
  }

  .table-data {
    padding: 18px;
    font-size: 1.05rem;
  }

  .section-title {
    font-size: 1.75rem;
    margin-top: 3rem;
    margin-bottom: 1.8rem;
  }

  .pricing-note {
    font-size: 1.05rem;
  }

  .footer-note {
    font-size: 1.05rem;
    margin-top: 3rem;
  }
}

/* Mobile responsiviteit */
@media (max-width: 768px) {
  .pricing-wrapper {
    padding: 1.5rem;
  }

  .pricing-title {
    font-size: 1.8rem;
  }

  .pricing-subtitle {
    font-size: 0.9rem;
  }

  .table-header1,
  .table-data {
    padding: 10px;
    font-size: 0.9rem;
  }

  .section-title {
    font-size: 1.3rem;
  }

  .pricing-note,
  .footer-note {
    font-size: 0.85rem;
  }
}

@media (max-width: 480px) {
  .pricing-wrapper {
    padding: 1rem;
  }

  .pricing-title {
    font-size: 1.6rem;
  }

  .pricing-subtitle {
    font-size: 0.85rem;
  }

  .table-header1,
  .table-data {
    padding: 8px;
    font-size: 0.8rem;
  }

  .section-title {
    font-size: 1.2rem;
  }

  .pricing-note,
  .footer-note {
    font-size: 0.8rem;
  }
}
</style>
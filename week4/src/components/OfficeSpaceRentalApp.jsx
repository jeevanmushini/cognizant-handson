const offices = [
  {
    id: 1,
    name: 'Sunrise Business Hub',
    address: '12 MG Road, Bangalore, Karnataka',
    rent: 45000,
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=200&fit=crop',
    area: '1200 sqft',
  },
  {
    id: 2,
    name: 'Skyline Corporate Tower',
    address: '88 Bandra Kurla Complex, Mumbai',
    rent: 95000,
    image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400&h=200&fit=crop',
    area: '2500 sqft',
  },
  {
    id: 3,
    name: 'Green Valley Workspace',
    address: '34 DLF Phase 3, Gurgaon, Haryana',
    rent: 38000,
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=400&h=200&fit=crop',
    area: '900 sqft',
  },
  {
    id: 4,
    name: 'Diamond Business Park',
    address: '7 Anna Salai, Chennai, Tamil Nadu',
    rent: 72000,
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=400&h=200&fit=crop',
    area: '1800 sqft',
  },
];

function OfficeCard({ office }) {
  const isAffordable = office.rent < 60000;
  return (
    <div className="office-card">
      <img
        src={office.image}
        alt={office.name}
        style={{ width: '100%', height: '160px', objectFit: 'cover' }}
        onError={e => { e.target.style.display = 'none'; }}
      />
      <div style={{ padding: '16px' }}>
        <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 6 }}>{office.name}</h3>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 10 }}>{office.address}</p>
        <div className="flex gap-3 items-center">
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>📐 {office.area}</span>
          <span className={`office-card ${isAffordable ? 'rent-red' : 'rent-green'}`} style={{
            fontWeight: 700,
            fontSize: '1rem',
            color: isAffordable ? 'var(--danger)' : 'var(--success)',
            marginLeft: 'auto',
          }}>
            ₹{office.rent.toLocaleString()}/mo
          </span>
        </div>
        <div className="mt-4">
          <span className={`tag ${isAffordable ? 'tag-warning' : 'tag-success'}`} style={{ fontSize: '0.7rem' }}>
            {isAffordable ? '⬇ Below ₹60,000' : '⬆ Above ₹60,000'}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function OfficeSpaceRentalApp() {
  const heading = <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: 8 }}>Office Space Rentals</h1>;

  const officeObject = {
    name: 'Featured Space',
    rent: 55000,
    address: '1 Whitefield, Bangalore',
  };

  return (
    <div className="exercise-card">
      <h2>Exercise 10 — Office Space Rental App (JSX)</h2>
      <p className="desc">
        Uses React JSX to create elements, set attributes, render DOM, loop through office data,
        and apply <span className="rent-red" style={{ color: 'var(--danger)', fontWeight: 700 }}>RED</span> for rent below ₹60,000 and{' '}
        <span style={{ color: 'var(--success)', fontWeight: 700 }}>GREEN</span> for rent above ₹60,000.
      </p>

      <div style={{ marginBottom: 20 }}>
        {heading}
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
          Browse premium office spaces · {offices.length} listings available
        </p>
      </div>

      <div className="info-card" style={{ marginBottom: 20 }}>
        <h3>🏢 Featured: {officeObject.name}</h3>
        <p>Address: {officeObject.address} · Rent:{' '}
          <span style={{ color: officeObject.rent < 60000 ? 'var(--danger)' : 'var(--success)', fontWeight: 700 }}>
            ₹{officeObject.rent.toLocaleString()}
          </span>
        </p>
      </div>

      <div className="grid-2 gap-4">
        {offices.map(office => <OfficeCard key={office.id} office={office} />)}
      </div>
    </div>
  );
}

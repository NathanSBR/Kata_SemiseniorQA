const randomSuffix = () => Math.random().toString(36).slice(2, 10);

const buildUser = () => {
  const suffix = randomSuffix();

  return {
    firstName: `QA${suffix}`,
    lastName: 'Automation',
    email: `qa.${suffix}@example.com`,
    password: `Pass${suffix}!`
  };
};

const buildContact = () => {
  const suffix = randomSuffix();

  return {
    firstName: `C${suffix}`,
    lastName: 'Original',
    birthdate: '1990-01-01',
    email: `contact.${suffix}@example.com`,
    phone: '3005550101',
    street1: 'Calle 100 # 10-20',
    street2: 'Oficina 301',
    city: 'Bogota',
    stateProvince: 'Cundinamarca',
    postalCode: '110111',
    country: 'Colombia'
  };
};

const buildUpdatedContact = (contact) => ({
  ...contact,
  lastName: 'Actualizado',
  phone: '3005559999',
  city: 'Medellin',
  stateProvince: 'Antioquia',
  postalCode: '050001'
});

module.exports = {
  buildUser,
  buildContact,
  buildUpdatedContact
};

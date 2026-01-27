require('dotenv').config();
const bcrypt = require('bcryptjs');
const app = require('./app');
const prisma = require('./lib/prisma');

const PORT = process.env.PORT || 5000;

const DEFAULT_USER = {
  name: 'Mehdi',
  password: 'Armegdoon313',
  role: 'admin',
};

async function ensureDefaultUser() {
  const existing = await prisma.user.findUnique({ where: { name: DEFAULT_USER.name } });
  if (existing) return;

  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash(DEFAULT_USER.password, salt);

  await prisma.user.create({
    data: {
      name: DEFAULT_USER.name,
      passwordHash,
      role: DEFAULT_USER.role,
    },
  });

  console.log('✅ Default user created');
}

(async () => {
  try {
    await ensureDefaultUser();
  } catch (error) {
    console.error('Default user seed error:', error);
  }

  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📊 API endpoints available at http://localhost:${PORT}/api`);
  });
})();
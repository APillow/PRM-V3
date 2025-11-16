(async()=>{ const { PrismaClient } = require('@prisma/client'); const p = new PrismaClient();
  const act = await p.activity.create({ data: { title: "Party at Clay's house", occurredAt: new Date(), body: 'Great time!' } });
  console.log('Seeded activity', act.id); process.exit(0);
})();

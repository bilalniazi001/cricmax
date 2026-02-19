// prisma/seed.js
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  // Create teams
  const india = await prisma.team.upsert({
    where: { name: 'India' },
    update: {},
    create: {
      name: 'India',
      shortCode: 'IND',
      country: 'India',
      logo: '🇮🇳',
      iccRanking: 1,
    },
  });

  const australia = await prisma.team.upsert({
    where: { name: 'Australia' },
    update: {},
    create: {
      name: 'Australia',
      shortCode: 'AUS',
      country: 'Australia',
      logo: '🇦🇺',
      iccRanking: 2,
    },
  });

  const england = await prisma.team.upsert({
    where: { name: 'England' },
    update: {},
    create: {
      name: 'England',
      shortCode: 'ENG',
      country: 'England',
      logo: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
      iccRanking: 3,
    },
  });

  const southAfrica = await prisma.team.upsert({
    where: { name: 'South Africa' },
    update: {},
    create: {
      name: 'South Africa',
      shortCode: 'SA',
      country: 'South Africa',
      logo: '🇿🇦',
      iccRanking: 4,
    },
  });

  // Create matches
  const match1 = await prisma.match.upsert({
    where: { id: 'match1' },
    update: {},
    create: {
      id: 'match1',
      title: 'India vs Australia - 1st ODI',
      series: 'Australia Tour of India 2024',
      format: 'ODI',
      status: 'live',
      venue: 'Wankhede Stadium',
      city: 'Mumbai',
      country: 'India',
      startTime: new Date('2024-02-17T10:00:00Z'),
      homeTeamId: india.id,
      awayTeamId: australia.id,
      tossInfo: 'Australia won the toss and elected to bat',
    },
  });

  const match2 = await prisma.match.upsert({
    where: { id: 'match2' },
    update: {},
    create: {
      id: 'match2',
      title: 'England vs South Africa - 2nd Test',
      series: 'England Tour of South Africa 2024',
      format: 'Test',
      status: 'scheduled',
      venue: 'Lord\'s Cricket Ground',
      city: 'London',
      country: 'England',
      startTime: new Date('2024-02-20T11:00:00Z'),
      homeTeamId: england.id,
      awayTeamId: southAfrica.id,
    },
  });

  const match3 = await prisma.match.upsert({
    where: { id: 'match3' },
    update: {},
    create: {
      id: 'match3',
      title: 'India vs England - Final T20',
      series: 'India Tour of England 2023',
      format: 'T20',
      status: 'completed',
      venue: 'Edgbaston',
      city: 'Birmingham',
      country: 'England',
      startTime: new Date('2023-07-29T18:00:00Z'),
      endTime: new Date('2023-07-29T21:30:00Z'),
      homeTeamId: england.id,
      awayTeamId: india.id,
      result: 'India won by 5 wickets',
      resultMargin: '5 wickets',
      manOfTheMatch: 'Virat Kohli',
    },
  });

  // Create live score for live match
  await prisma.liveScore.upsert({
    where: { matchId: match1.id },
    update: {},
    create: {
      matchId: match1.id,
      homeTeamScore: 245,
      homeTeamWickets: 3,
      homeTeamOvers: 35.2,
      awayTeamScore: 0,
      awayTeamWickets: 0,
      awayTeamOvers: 0,
      currentBattingTeamId: australia.id,
      currentRun: 245,
      targetRuns: 246,
      requiredRunRate: 2.45,
    },
  });

  console.log('Database seeded successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
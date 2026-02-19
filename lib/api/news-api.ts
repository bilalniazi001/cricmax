// lib/api/news-api.ts
import { NewsArticle, NewsCategory, NewsResponse } from '../../types/news';

// Mock data for news articles
const mockNewsArticles: NewsArticle[] = [
  {
    id: '1',
    slug: 'india-wins-world-cup-2023',
    title: 'India Clinches World Cup 2023 After Thrilling Final',
    excerpt: 'Team India creates history by winning the ICC World Cup 2023 after an epic final against Australia at Narendra Modi Stadium.',
    content: 'In a thrilling final at the Narendra Modi Stadium, Team India emerged victorious against Australia to claim their third World Cup title. Chasing a target of 240, India reached 241/4 in 43 overs. Virat Kohli and KL Rahul played crucial knocks, while the bowlers set up the win with a disciplined performance. This victory marks a historic moment for Indian cricket, coming after 12 years since their last World Cup win in 2011.',
    category: 'match-reports',
    author: {
      id: '1',
      name: 'Rahul Dravid',
      avatar: '/avatars/dravid.jpg',
      role: 'Chief Editor'
    },
    featuredImage: '/images/world-cup-final.jpg',
    readTime: 5,
    publishedDate: '2023-11-20',
    updatedDate: '2023-11-21',
    tags: ['World Cup', 'India', 'Cricket', 'Final', 'Victory'],
    views: 12500,
    likes: 890,
    comments: 245,
    isFeatured: true,
    isTrending: true,
    relatedArticles: ['2', '3']
  },
  {
    id: '2',
    slug: 'kohli-retires-odi',
    title: 'Virat Kohli Announces Retirement from ODI Cricket',
    excerpt: 'Indian batting maestro Virat Kohli announces shock retirement from ODI cricket after World Cup victory.',
    content: 'In a press conference following India\'s World Cup triumph, Virat Kohli announced his retirement from ODI cricket. "I feel this is the perfect time to step away and give younger players an opportunity," Kohli said. The 35-year-old finishes his ODI career with 13,794 runs, 50 centuries, and a legacy as one of cricket\'s greatest batsmen. He will continue to play Test and T20 cricket for India.',
    category: 'transfers',
    author: {
      id: '2',
      name: 'Harsha Bhogle',
      avatar: '/avatars/harsha.jpg',
      role: 'Senior Analyst'
    },
    featuredImage: '/images/kohli-retirement.jpg',
    readTime: 4,
    publishedDate: '2023-11-21',
    tags: ['Virat Kohli', 'Retirement', 'India', 'ODI'],
    views: 18900,
    likes: 1200,
    comments: 310,
    isFeatured: false,
    isTrending: true,
    relatedArticles: ['1', '3']
  },
  {
    id: '3',
    slug: 'ipl-2024-auction-analysis',
    title: 'IPL 2024 Auction: Complete Analysis and Team Strategies',
    excerpt: 'Detailed analysis of IPL 2024 mega auction, team strategies, and key player acquisitions.',
    content: 'The IPL 2024 auction saw record-breaking bids and strategic masterstrokes from all 10 franchises. Mitchell Starc became the most expensive player in IPL history at ₹24.75 crore, followed by Pat Cummins at ₹20.5 crore. This analysis breaks down each team\'s strategy, budget allocation, and how the auction impacts their chances in the upcoming season. Key takeaways include CSK\'s balanced approach, MI\'s aggressive bidding, and RCB\'s focus on bowling.',
    category: 'analysis',
    author: {
      id: '3',
      name: 'Aakash Chopra',
      avatar: '/avatars/aakash.jpg',
      role: 'IPL Expert'
    },
    featuredImage: '/images/ipl-auction.jpg',
    readTime: 8,
    publishedDate: '2023-12-15',
    tags: ['IPL', 'Auction', 'Analysis', 'Cricket'],
    views: 15600,
    likes: 650,
    comments: 189,
    isFeatured: true,
    isTrending: false,
    relatedArticles: ['4', '5']
  },
  {
    id: '4',
    slug: 'pat-cummins-interview',
    title: 'Exclusive Interview: Pat Cummins on Captaincy and World Cup Win',
    excerpt: 'Australian captain Pat Cummins opens up about leadership challenges and World Cup triumph in exclusive interview.',
    content: 'In an exclusive interview with CricMax, Pat Cummins reflects on Australia\'s World Cup campaign, his leadership philosophy, and the challenges of captaining in all formats. "Leading Australia is the greatest honor. The World Cup final was intense, but the team showed incredible character," Cummins revealed. He also discussed the upcoming Test series and the future of Australian cricket.',
    category: 'interviews',
    author: {
      id: '4',
      name: 'Mark Taylor',
      avatar: '/avatars/taylor.jpg',
      role: 'Interviewer'
    },
    featuredImage: '/images/cummins-interview.jpg',
    readTime: 6,
    publishedDate: '2023-11-25',
    tags: ['Interview', 'Pat Cummins', 'Australia', 'Captaincy'],
    views: 14200,
    likes: 520,
    comments: 145,
    isFeatured: false,
    isTrending: true,
    relatedArticles: ['1', '2']
  },
  {
    id: '5',
    slug: 'pakistan-new-coach',
    title: 'Pakistan Appoints Former Captain as New Head Coach',
    excerpt: 'PCB announces appointment of former captain as new head coach ahead of important season.',
    content: 'The Pakistan Cricket Board has confirmed the appointment of Mohammad Yousuf as the new head coach of the national team. The legendary batsman will take charge immediately, with a focus on rebuilding the team for the next World Cup cycle. Yousuf expressed his excitement, saying, "It\'s an honor to coach the team I captained. I see immense potential in this squad."',
    category: 'transfers',
    author: {
      id: '5',
      name: 'Ramiz Raja',
      avatar: '/avatars/ramiz.jpg',
      role: 'PCB Analyst'
    },
    featuredImage: '/images/pakistan-coach.jpg',
    readTime: 3,
    publishedDate: '2023-11-28',
    tags: ['Pakistan', 'Coach', 'Appointment', 'Mohammad Yousuf'],
    views: 13100,
    likes: 410,
    comments: 167,
    isFeatured: false,
    isTrending: false
  },
  {
    id: '6',
    slug: 'england-bazball-analysis',
    title: 'Bazball Revolution: Complete Analysis of England\'s New Approach',
    excerpt: 'In-depth analysis of England\'s Bazball approach and its impact on test cricket.',
    content: 'Since Brendon McCullum and Ben Stokes took charge, England\'s Test team has transformed completely. This analysis examines the Bazball philosophy, its statistical impact, and whether it\'s sustainable. England\'s run rate has increased from 3.12 to 4.89, and they\'ve won 13 of 17 Tests. Critics question the approach against top bowling attacks, but the results speak for themselves.',
    category: 'analysis',
    author: {
      id: '6',
      name: 'Nasser Hussain',
      avatar: '/avatars/nasser.jpg',
      role: 'Test Cricket Expert'
    },
    featuredImage: '/images/bazball.jpg',
    readTime: 7,
    publishedDate: '2023-12-01',
    tags: ['England', 'Bazball', 'Test Cricket', 'Analysis'],
    views: 13800,
    likes: 490,
    comments: 178,
    isFeatured: true,
    isTrending: false,
    relatedArticles: ['3', '8']
  },
  {
    id: '7',
    slug: 'bangladesh-t20-victory',
    title: 'Bangladesh Creates History with T20 Series Win Over India',
    excerpt: 'Bangladesh cricket team creates history by winning T20 series against India on home soil.',
    content: 'Bangladesh secured their first-ever T20I series victory against India with a thrilling 5-run win in the second match. The hosts defended 152 runs, with Mehidy Hasan Miraz claiming 4-21. This historic win signals Bangladesh\'s rise as a competitive force in T20 cricket. Captain Shakib Al Hasan praised the team\'s collective effort and fighting spirit.',
    category: 'match-reports',
    author: {
      id: '7',
      name: 'Mashrafe Mortaza',
      avatar: '/avatars/mashrafe.jpg',
      role: 'Bangladesh Correspondent'
    },
    featuredImage: '/images/bangladesh-victory.jpg',
    readTime: 4,
    publishedDate: '2023-12-05',
    tags: ['Bangladesh', 'T20', 'India', 'Historic'],
    views: 12700,
    likes: 380,
    comments: 156,
    isFeatured: false,
    isTrending: true
  },
  {
    id: '8',
    slug: 'women-cricket-growth',
    title: 'Women\'s Cricket: Record Growth and Future Prospects',
    excerpt: 'Analysis of the phenomenal growth in women\'s cricket and future development prospects.',
    content: 'Women\'s cricket has experienced unprecedented growth in 2023. Record viewership, sold-out stadiums, and increased investment highlight the sport\'s bright future. This analysis covers the impact of the WPL, equal pay initiatives, and the road ahead. Key challenges include expanding the talent pool and maintaining momentum beyond major tournaments.',
    category: 'women-cricket',
    author: {
      id: '8',
      name: 'Mithali Raj',
      avatar: '/avatars/mithali.jpg',
      role: 'Women\'s Cricket Expert'
    },
    featuredImage: '/images/women-cricket.jpg',
    readTime: 5,
    publishedDate: '2023-12-08',
    tags: ['Women Cricket', 'Growth', 'Development', 'WPL'],
    views: 11900,
    likes: 340,
    comments: 134,
    isFeatured: false,
    isTrending: false,
    relatedArticles: ['6']
  },
  {
    id: '9',
    slug: 'afghanistan-cricket-rise',
    title: 'The Rise of Afghanistan Cricket: From Refugee Camps to World Stage',
    excerpt: 'Inspiring story of Afghanistan cricket\'s rise from refugee camps to competing at highest level.',
    content: 'Afghanistan\'s cricket journey is one of sport\'s greatest stories. From playing in refugee camps to competing in World Cups, the team has defied all odds. This feature traces their remarkable journey, profiles key players like Rashid Khan, and examines the challenges ahead. Despite limited resources, Afghanistan has become a formidable force in world cricket.',
    category: 'analysis',
    author: {
      id: '9',
      name: 'Rashid Khan',
      avatar: '/avatars/rashid.jpg',
      role: 'Afghanistan Captain'
    },
    featuredImage: '/images/afghanistan-cricket.jpg',
    readTime: 6,
    publishedDate: '2023-12-10',
    tags: ['Afghanistan', 'Rise', 'Inspiration', 'Cricket'],
    views: 12300,
    likes: 390,
    comments: 142,
    isFeatured: true,
    isTrending: false
  },
  {
    id: '10',
    slug: 'south-africa-test-victory',
    title: 'South Africa\'s Historic Test Victory in Australia',
    excerpt: 'South Africa creates history with first test series win in Australia in decades.',
    content: 'South Africa secured their first Test series victory in Australia since 2008 with a dominant performance at the SCG. Kagiso Rabada\'s 11 wickets and Aiden Markram\'s century were highlights. This victory marks a new era for South African cricket under captain Temba Bavuma. The Proteas showed remarkable resilience and skill throughout the series.',
    category: 'match-reports',
    author: {
      id: '10',
      name: 'Graeme Smith',
      avatar: '/avatars/smith.jpg',
      role: 'South Africa Analyst'
    },
    featuredImage: '/images/sa-victory.jpg',
    readTime: 4,
    publishedDate: '2023-12-12',
    tags: ['South Africa', 'Test', 'Australia', 'Historic'],
    views: 11800,
    likes: 320,
    comments: 128,
    isFeatured: false,
    isTrending: false
  },
];

// Mock categories
const mockCategories: NewsCategory[] = [
  { id: '1', name: 'Match Reports', slug: 'match-reports', count: 45, color: '#dc2626' },
  { id: '2', name: 'Analysis', slug: 'analysis', count: 38, color: '#2563eb' },
  { id: '3', name: 'Interviews', slug: 'interviews', count: 22, color: '#16a34a' },
  { id: '4', name: 'Transfers', slug: 'transfers', count: 15, color: '#9333ea' },
  { id: '5', name: 'IPL', slug: 'ipl', count: 67, color: '#ca8a04' },
  { id: '6', name: 'International', slug: 'international', count: 89, color: '#4f46e5' },
  { id: '7', name: 'Women Cricket', slug: 'women-cricket', count: 28, color: '#db2777' },
  { id: '8', name: 'Domestic', slug: 'domestic', count: 34, color: '#6b7280' },
];

export async function getNewsArticles(page: number = 1, limit: number = 10): Promise<NewsResponse> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const start = (page - 1) * limit;
  const end = start + limit;
  const paginatedArticles = mockNewsArticles.slice(start, end);
  
  return {
    articles: paginatedArticles,
    categories: mockCategories,
    total: mockNewsArticles.length,
    page,
    limit,
  };
}

export async function getNewsCategories(): Promise<NewsCategory[]> {
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockCategories;
}

export async function getArticleBySlug(slug: string): Promise<NewsArticle | null> {
  await new Promise(resolve => setTimeout(resolve, 300));
  const article = mockNewsArticles.find(article => article.slug === slug);
  return article || null;
}

export async function getRelatedArticles(articleId: string): Promise<NewsArticle[]> {
  await new Promise(resolve => setTimeout(resolve, 300));
  
  const currentArticle = mockNewsArticles.find(a => a.id === articleId);
  if (!currentArticle || !currentArticle.relatedArticles) {
    return mockNewsArticles
      .filter(a => a.id !== articleId)
      .slice(0, 3);
  }
  
  return mockNewsArticles
    .filter(a => currentArticle.relatedArticles?.includes(a.id))
    .slice(0, 3);
}

export async function getArticlesByCategory(categorySlug: string): Promise<NewsArticle[]> {
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockNewsArticles.filter(article => article.category === categorySlug);
}

export async function getTrendingArticles(): Promise<NewsArticle[]> {
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockNewsArticles
    .filter(article => article.isTrending)
    .sort((a, b) => b.views - a.views);
}

export async function getFeaturedArticle(): Promise<NewsArticle | null> {
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockNewsArticles.find(article => article.isFeatured) || null;
}
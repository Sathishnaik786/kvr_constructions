export interface NewsPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  category: string;
  author: string;
  tags: string[];
}

export const newsPosts: NewsPost[] = [
  {
    id: 'n1',
    title: 'The Future of Sustainable Construction in 2024',
    excerpt: 'Explore how green materials and energy-efficient designs are revolutionizing the construction industry.',
    content: 'Sustainable construction is no longer a niche trend; it’s a global necessity. From using recycled materials to implementing smart energy systems, KVR Constructions is at the forefront of this revolution. Our latest projects incorporate solar-ready roofing and carbon-negative concrete additives...',
    image: 'https://nestcon.com/wp-content/uploads/2022/04/Sustainable-Construction-1170x600-1.jpg',
    date: 'March 25, 2024',
    category: 'Sustainability',
    author: 'KVR Editorial',
    tags: ['Green Building', 'Future Tech', 'Energy Efficient'],
  },
  {
    id: 'n2',
    title: 'Modernizing Urban Infrastructure: A New Approach',
    excerpt: 'How KVR is tackling the challenges of building in densely populated urban environments.',
    content: 'Urban construction requires precision and innovation. We discuss our latest techniques for modular construction and vertical integration in metropolitan hubs like Hyderabad...',
    image: 'https://www.ierek.com/news/wp-content/uploads/2025/06/genrate-a-creative-photo-describing-the-title-and-with-this-title-written-on-it-_Modernizing-20th-Century-Infrastructure-for-Future-Cities.jpg',
    date: 'March 18, 2024',
    category: 'Innovation',
    author: 'Infrastructure Specialist',
    tags: ['Urban Planning', 'Smart Cities', 'Civic Engineering'],
  },
  {
    id: 'n3',
    title: 'Safety First: Our New Zero-Harm Policy',
    excerpt: 'Learn about KVR’s commitment to site safety and our latest digital tracking systems.',
    content: 'Safety is our highest priority. We have implemented new IoT-enabled safety helmets and AI-driven site monitoring to ensure that every worker returns home safely...',
    image: 'https://media.licdn.com/dms/image/v2/C5612AQGRW0A5B0xyNg/article-cover_image-shrink_600_2000/article-cover_image-shrink_600_2000/0/1594017985089?e=2147483647&v=beta&t=SrJPsZLkRYttqjxAFJk6pdalAaRm1_gHAklw7Xnejts',
    date: 'March 10, 2024',
    category: 'Corporate',
    author: 'Safety Director',
    tags: ['Safety', 'OHS', 'Site Management'],
  },
  {
    id: 'n4',
    title: 'KVR Construction Wins National Excellence Award',
    excerpt: 'Celebrating our recent recognition for the Skyview Tower project.',
    content: 'We are proud to announce that KVR Constructions has been awarded the Gold Medal for Architectural Engineering for our work on the Skyview Tower. This award recognizes our innovation in structural integrity and aesthetic design...',
    image: 'https://images.pexels.com/photos/439416/pexels-photo-439416.jpeg',
    date: 'March 02, 2024',
    category: 'Award',
    author: 'Corporate Relations',
    tags: ['Award', 'Excellence', 'Skyview Tower'],
  },
  {
    id: 'n5',
    title: 'Building for the Next Generation: Career Insights',
    excerpt: 'A look into how we are training our young engineers for the future of building.',
    content: 'At KVR, we believe in nurturing talent. Our internship and graduate programs are designed to provide hands-on experience with the latest BIM technologies and project management tools...',
    image: 'https://images.pexels.com/photos/3183153/pexels-photo-3183153.jpeg',
    date: 'February 24, 2024',
    category: 'Careers',
    author: 'HR Department',
    tags: ['Mentorship', 'Engineering', 'Training'],
  },
  {
    id: 'n6',
    title: 'Integrating AI in Construction Management',
    excerpt: 'How artificial intelligence is streamlining our project timelines and resource allocation.',
    content: 'AI is changing how we plan and execute builds. By analyzing historical data and current site progress, our AI systems help us predict bottlenecks and optimize our supply chain...',
    image: 'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg',
    date: 'February 15, 2024',
    category: 'Technology',
    author: 'Tech Lead',
    tags: ['AI', 'Management', 'Efficiency'],
  }
];

'use client'

import BlogCard from './BlogCard'

export default function TrendingSection() {
  const trendingBlogs = [
    {
      title: "Meal Prep Mastery: 7 Days of Healthy Eating",
      description: "Meal Prep Mastery: 7 Days of Healthy Eating. Days of Healthy Eating Days of Healthy Eating Days of Healthy Eating Meal Prep Mastery",
      author: "Alex Brown",
      date: "June 22, 2025",
      readTime: "8 min read",
      comments: 45,
      views: 2300,
      image: "/blog5.jpg",
      category: "Nutrition"
    },
    {
      title: "Meal Prep Mastery: 7 Days of Healthy Eating",
      description: "Meal Prep Mastery: 7 Days of Healthy Eating. Days of Healthy Eating Days of Healthy Eating Days of Healthy Eating Meal Prep Mastery",
      author: "Emma Davis",
      date: "June 21, 2025",
      readTime: "6 min read",
      comments: 38,
      views: 1900,
      image: "/blog6.jpg",
      category: "Mental Health"
    },
    {
      title: "Meal Prep Mastery: 7 Days of Healthy Eating",
      description: "Meal Prep Mastery: 7 Days of Healthy Eating. Days of Healthy Eating Days of Healthy Eating Days of Healthy Eating Meal Prep Mastery",
      author: "Ryan Miller",
      date: "June 20, 2025",
      readTime: "10 min read",
      comments: 52,
      views: 3100,
      image: "/blog7.jpg",
      category: "Strength Training"
    },
    {
      title: "Meal Prep Mastery: 7 Days of Healthy Eating",
      description: "Meal Prep Mastery: 7 Days of Healthy Eating. Days of Healthy Eating Days of Healthy Eating Days of Healthy Eating Meal Prep Mastery",
      author: "Lisa Anderson",
      date: "June 19, 2025",
      readTime: "5 min read",
      comments: 28,
      views: 1600,
      image: "/blog8.jpg",
      category: "Recovery"
    },
    {
      title: "Meal Prep Mastery: 7 Days of Healthy Eating",
      description: "Meal Prep Mastery: 7 Days of Healthy Eating. Days of Healthy Eating Days of Healthy Eating Days of Healthy Eating Meal Prep Mastery",
      author: "Chris Taylor",
      date: "June 18, 2025",
      readTime: "7 min read",
      comments: 41,
      views: 2500,
      image: "/blog9.jpg",
      category: "Cardio"
    },
    {
      title: "Meal Prep Mastery: 7 Days of Healthy Eating",
      description: "Meal Prep Mastery: 7 Days of Healthy Eating. Days of Healthy Eating Days of Healthy Eating Days of Healthy Eating Meal Prep Mastery",
      author: "Nina Patel",
      date: "June 17, 2025",
      readTime: "9 min read",
      comments: 36,
      views: 2100,
      image: "/blog10.jpg",
      category: "Flexibility"
    }
  ]

  return (
    <section className="mb-8 sm:mb-12">
      <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">TRENDING</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {trendingBlogs.map((blog, index) => (
          <BlogCard key={index} {...blog} />
        ))}
      </div>
    </section>
  )
}
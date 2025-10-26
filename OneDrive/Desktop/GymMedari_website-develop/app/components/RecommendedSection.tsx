'use client'

import BlogCard from './BlogCard'

export default function RecommendedSection() {
  const recommendedBlogs = [
    {
      title: "Meal Prep Mastery: 7 Days of Healthy Eating",
      description: "Meal Prep Mastery: 7 Days of Healthy Eating. Days of Healthy Eating Days of Healthy Eating...",
      author: "John Doe",
      date: "June 26, 2025",
      readTime: "6 min read",
      comments: 24,
      views: 1200,
      image: "/blog1.jpg",
      category: "Healthy Eating"
    },
    {
      title: "Meal Prep Mastery: 7 Days of Healthy Eating",
      description: "Meal Prep Mastery: 7 Days of Healthy Eating. Days of Healthy Eating Days of Healthy Eating...",
      author: "Jane Smith",
      date: "June 25, 2025",
      readTime: "5 min read",
      comments: 18,
      views: 980,
      image: "/blog2.jpg",
      category: "Mind Training"
    },
    {
      title: "Meal Prep Mastery: 7 Days of Healthy Eating",
      description: "Meal Prep Mastery: 7 Days of Healthy Eating. Days of Healthy Eating Days of Healthy Eating...",
      author: "Mike Johnson",
      date: "June 24, 2025",
      readTime: "7 min read",
      comments: 32,
      views: 1500,
      image: "/blog3.jpg",
      category: "Mindfulness"
    },
    {
      title: "Meal Prep Mastery: 7 Days of Healthy Eating",
      description: "Meal Prep Mastery: 7 Days of Healthy Eating. Days of Healthy Eating Days of Healthy Eating...",
      author: "Sarah Wilson",
      date: "June 23, 2025",
      readTime: "4 min read",
      comments: 12,
      views: 750,
      image: "/blog4.jpg",
      category: "Workout"
    }
  ]

  return (
    <section className="mb-8 sm:mb-12">
      <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">RECOMMENDED</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {recommendedBlogs.map((blog, index) => (
          <BlogCard key={index} {...blog} />
        ))}
      </div>
    </section>
  )
}
import React from 'react'
import { Link } from 'react-router-dom'
import postsData from '../data/posts.json'
import './HomePage.css'

const HomePage = () => {
  const featuredPosts = postsData.posts.filter(post => post.featured).slice(0, 3)

  return (
    <div className="home-page">
      {}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content fade-in">
            <h1 className="hero-title">
              <span className="hero-icon">📸</span>
              مرحباً بك في عدسة
            </h1>
            <p className="hero-subtitle">
              عالم التصوير الفوتوغرافي الاحترافي
            </p>
            <p className="hero-description">
              اكتشف أسرار التصوير الفوتوغرافي من خلال مقالاتنا الاحترافية ونصائحنا المتخصصة
            </p>
            <div className="hero-buttons">
              <Link to="/blog" className="btn btn-primary">
                تصفح المقالات
              </Link>
            </div>
          </div>
        </div>
      </section>

      {}
      <section className="featured-section">
        <div className="container">
          <h2 className="section-title">أحدث المقالات</h2>
          <div className="featured-grid">
            {featuredPosts.map((post, index) => (
              <article 
                key={post.id} 
                className="featured-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="featured-card-image">
                  <img src={post.image} alt={post.title} />
                  <div className="featured-card-overlay">
                    <span className="badge">{post.category}</span>
                  </div>
                </div>
                <div className="featured-card-content">
                  <div className="featured-card-meta">
                    <span>
                      <i className="fas fa-calendar"></i>
                      {new Date(post.date).toLocaleDateString('ar-EG', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </span>
                    <span>
                      <i className="fas fa-clock"></i>
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="featured-card-title">
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="featured-card-excerpt">{post.excerpt}</p>
                  <div className="featured-card-author">
                    <img 
                      src={post.author.avatar} 
                      alt={post.author.name}
                      className="author-avatar"
                    />
                    <div className="author-info">
                      <span className="author-name">{post.author.name}</span>
                      <span className="author-role">{post.author.role}</span>
                    </div>
                  </div>
                  <Link to={`/blog/${post.slug}`} className="btn btn-outline">
                    اقرأ المزيد
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <div className="featured-cta">
            <Link to="/blog" className="btn btn-primary">
              عرض جميع المقالات
            </Link>
          </div>
        </div>
      </section>

      {}
      <section className="categories-section">
        <div className="container">
          <h2 className="section-title">تصفح حسب التصنيف</h2>
          <div className="categories-grid">
            {['إضاءة', 'بورتريه', 'مناظر طبيعية', 'معالجة', 'تصوير ليلي', 'معدات'].map((category, index) => (
              <Link 
                to={`/blog?category=${encodeURIComponent(category)}`}
                key={index}
                className="category-card"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="category-icon">
                  <i className={getCategoryIcon(category)}></i>
                </div>
                <h3>{category}</h3>
                <p>{getCategoryCount(category, postsData.posts)} مقال</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

const getCategoryIcon = (category) => {
  const icons = {
    'إضاءة': 'fas fa-lightbulb',
    'بورتريه': 'fas fa-user',
    'مناظر طبيعية': 'fas fa-mountain',
    'معالجة': 'fas fa-magic',
    'تصوير ليلي': 'fas fa-moon',
    'معدات': 'fas fa-camera'
  }
  return icons[category] || 'fas fa-image'
}

const getCategoryCount = (category, posts) => {
  return posts.filter(post => post.category === category).length
}

export default HomePage

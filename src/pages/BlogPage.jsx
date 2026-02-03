import React, { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import postsData from '../data/posts.json'
import './BlogPage.css'

const BlogPage = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'الكل')
  const [currentPage, setCurrentPage] = useState(1)
  const [viewMode, setViewMode] = useState('grid') 
  const postsPerPage = 6
  const categories = ['الكل', ...new Set(postsData.posts.map(post => post.category))]

  const filteredPosts = postsData.posts.filter(post => {
    const matchesSearch = 
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.content.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesCategory = selectedCategory === 'الكل' || post.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  const indexOfLastPost = currentPage * postsPerPage
  const indexOfFirstPost = indexOfLastPost - postsPerPage
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost)
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage)

  useEffect(() => {
    setCurrentPage(1)
  }, [searchTerm, selectedCategory])

  useEffect(() => {
    if (selectedCategory !== 'الكل') {
      setSearchParams({ category: selectedCategory })
    } else {
      setSearchParams({})
    }
  }, [selectedCategory, setSearchParams])

  const handleCategoryChange = (category) => {
    setSelectedCategory(category)
  }

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="blog-page">
      {}
      <section className="blog-header">
        <div className="container">
          <h1 className="page-title fade-in">المدونة</h1>
          <p className="page-subtitle fade-in">استكشف عالم التصوير الفوتوغرافي</p>
        </div>
      </section>

      <div className="container">
        {}
        <div className="blog-controls">
          {}
          <div className="search-box">
            <i className="fas fa-search"></i>
            <input
              type="text"
              placeholder="ابحث عن مقال..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button 
                className="clear-search"
                onClick={() => setSearchTerm('')}
              >
                <i className="fas fa-times"></i>
              </button>
            )}
          </div>

          {}
          <div className="view-toggle">
            <button
              className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
              title="عرض شبكي"
            >
              <i className="fas fa-th"></i>
            </button>
            <button
              className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
              title="عرض قائمة"
            >
              <i className="fas fa-list"></i>
            </button>
          </div>
        </div>

        {}
        <div className="category-filter">
          {categories.map((category) => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => handleCategoryChange(category)}
            >
              {category}
              {category !== 'الكل' && (
                <span className="category-count">
                  {postsData.posts.filter(p => p.category === category).length}
                </span>
              )}
            </button>
          ))}
        </div>

        {currentPosts.length > 0 ? (
          <div className={`posts-container ${viewMode}-view`}>
            {currentPosts.map((post, index) => (
              <article 
                key={post.id} 
                className="post-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="post-image">
                  <Link to={`/blog/${post.slug}`}>
                    <img src={post.image} alt={post.title} />
                  </Link>
                  <span className="post-badge">{post.category}</span>
                </div>
                <div className="post-content">
                  <div className="post-meta">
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
                  <h2 className="post-title">
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="post-excerpt">{post.excerpt}</p>
                  <div className="post-footer">
                    <div className="post-author">
                      <img 
                        src={post.author.avatar} 
                        alt={post.author.name}
                        className="author-avatar-small"
                      />
                      <div className="author-info-small">
                        <span className="author-name-small">{post.author.name}</span>
                      </div>
                    </div>
                    <Link to={`/blog/${post.slug}`} className="read-more">
                      اقرأ المزيد
                      <i className="fas fa-arrow-left"></i>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="no-results">
            <i className="fas fa-search"></i>
            <h3>لم يتم العثور على نتائج</h3>
            <p>جرب البحث بكلمات مختلفة أو اختر تصنيف آخر</p>
            <button 
              className="btn btn-primary"
              onClick={() => {
                setSearchTerm('')
                setSelectedCategory('الكل')
              }}
            >
              إعادة تعيين الفلاتر
            </button>
          </div>
        )}

        {}
        {totalPages > 1 && currentPosts.length > 0 && (
          <div className="pagination">
            <button
              className="pagination-btn"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              <i className="fas fa-chevron-right"></i>
            </button>

            {[...Array(totalPages)].map((_, index) => {
              const pageNumber = index + 1
              if (
                pageNumber === 1 ||
                pageNumber === totalPages ||
                (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
              ) {
                return (
                  <button
                    key={pageNumber}
                    className={`pagination-btn ${currentPage === pageNumber ? 'active' : ''}`}
                    onClick={() => handlePageChange(pageNumber)}
                  >
                    {pageNumber}
                  </button>
                )
              } else if (
                pageNumber === currentPage - 2 ||
                pageNumber === currentPage + 2
              ) {
                return <span key={pageNumber} className="pagination-dots">...</span>
              }
              return null
            })}

            <button
              className="pagination-btn"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              <i className="fas fa-chevron-left"></i>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default BlogPage

import React, { useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import postsData from '../data/posts.json'
import './BlogDetailsPage.css'

const BlogDetailsPage = () => {
  const { slug } = useParams()
  const navigate = useNavigate()
  
  const post = postsData.posts.find(p => p.slug === slug)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  if (!post) {
    navigate('/404')
    return null
  }
  const relatedPosts = postsData.posts
    .filter(p => p.category === post.category && p.id !== post.id)
    .slice(0, 3)

  const formatContent = (content) => {
    return content.split('\n\n').map((paragraph, index) => {
      if (paragraph.startsWith('## ')) {
        return <h2 key={index} className="content-heading">{paragraph.replace('## ', '')}</h2>
      }
      return <p key={index} className="content-paragraph">{paragraph}</p>
    })
  }

  return (
    <div className="blog-details-page">
      {}
      <section className="post-hero">
        <div className="post-hero-overlay"></div>
        <img src={post.image} alt={post.title} className="post-hero-image" />
        <div className="container">
          <div className="post-hero-content">
            <span className="post-hero-badge">{post.category}</span>
            <h1 className="post-hero-title">{post.title}</h1>
            <div className="post-hero-meta">
              <div className="post-hero-author">
                <img src={post.author.avatar} alt={post.author.name} />
                <div>
                  <span className="author-name">{post.author.name}</span>
                  <span className="author-role">{post.author.role}</span>
                </div>
              </div>
              <div className="post-hero-info">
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
            </div>
          </div>
        </div>
      </section>

      {}
      <div className="container">
        <div className="post-layout">
          {}
          <article className="post-main-content">
            <div className="post-excerpt-box">
              <p>{post.excerpt}</p>
            </div>

            <div className="post-content-body">
              {formatContent(post.content)}
            </div>

            {}
            {post.tags && post.tags.length > 0 && (
              <div className="post-tags">
                <h3>الوسوم:</h3>
                <div className="tags-list">
                  {post.tags.map((tag, index) => (
                    <span key={index} className="tag">
                      <i className="fas fa-tag"></i>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {}
            <div className="post-share">
              <h3>شارك المقال:</h3>
              <div className="share-buttons">
                <a href="#" className="share-btn facebook">
                  <i className="fab fa-facebook-f"></i>
                  Facebook
                </a>
                <a href="#" className="share-btn twitter">
                  <i className="fab fa-twitter"></i>
                  Twitter
                </a>
                <a href="#" className="share-btn whatsapp">
                  <i className="fab fa-whatsapp"></i>
                  WhatsApp
                </a>
                <a href="#" className="share-btn linkedin">
                  <i className="fab fa-linkedin-in"></i>
                  LinkedIn
                </a>
              </div>
            </div>

            {}
            <div className="author-box">
              <img src={post.author.avatar} alt={post.author.name} />
              <div className="author-box-content">
                <h3>{post.author.name}</h3>
                <p className="author-box-role">{post.author.role}</p>
                <p className="author-box-bio">
                  مصور محترف متخصص في {post.category} مع خبرة تمتد لأكثر من 10 سنوات في مجال التصوير الفوتوغرافي.
                </p>
              </div>
            </div>

            {}
            <div className="post-navigation">
              <Link to="/blog" className="btn btn-outline">
                <i className="fas fa-arrow-right"></i>
                العودة للمدونة
              </Link>
            </div>
          </article>

          {}
          <aside className="post-sidebar">
            {}
            {relatedPosts.length > 0 && (
              <div className="sidebar-widget">
                <h3 className="widget-title">مقالات مشابهة</h3>
                <div className="related-posts">
                  {relatedPosts.map((relatedPost) => (
                    <Link
                      key={relatedPost.id}
                      to={`/blog/${relatedPost.slug}`}
                      className="related-post-card"
                    >
                      <img src={relatedPost.image} alt={relatedPost.title} />
                      <div className="related-post-content">
                        <span className="related-post-category">{relatedPost.category}</span>
                        <h4>{relatedPost.title}</h4>
                        <span className="related-post-date">
                          {new Date(relatedPost.date).toLocaleDateString('ar-EG')}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {}
            <div className="sidebar-widget">
              <h3 className="widget-title">التصنيفات</h3>
              <div className="categories-widget">
                {[...new Set(postsData.posts.map(p => p.category))].map((category, index) => (
                  <Link
                    key={index}
                    to={`/blog?category=${encodeURIComponent(category)}`}
                    className="category-widget-item"
                  >
                    <span>{category}</span>
                    <span className="category-widget-count">
                      {postsData.posts.filter(p => p.category === category).length}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

export default BlogDetailsPage

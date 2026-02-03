import React from 'react'
import { Link } from 'react-router-dom'
import './NotFoundPage.css'

const NotFoundPage = () => {
  return (
    <div className="not-found-page">
      <div className="container">
        <div className="not-found-content">
          <div className="not-found-animation">
            <div className="camera-icon">
              <i className="fas fa-camera"></i>
            </div>
            <div className="error-code">404</div>
          </div>

          <h1 className="not-found-title">عذراً، الصفحة غير موجودة!</h1>
          <p className="not-found-description">
            يبدو أن الصفحة التي تبحث عنها قد انتقلت أو لم تعد موجودة.
            <br />
            ربما كانت مجرد ظل عابر في عدستنا!
          </p>

          <div className="not-found-suggestions">
            <h3>ماذا تريد أن تفعل؟</h3>
            <div className="suggestions-grid">
              <Link to="/" className="suggestion-card">
                <i className="fas fa-home"></i>
                <h4>العودة للرئيسية</h4>
                <p>ابدأ من جديد من الصفحة الرئيسية</p>
              </Link>

              <Link to="/blog" className="suggestion-card">
                <i class="fa-solid fa-newspaper"></i>
                <h4>تصفح المدونة</h4>
                <p>اكتشف أحدث مقالات التصوير</p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NotFoundPage

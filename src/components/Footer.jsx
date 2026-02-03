import React from "react";
import "./Footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-logo">
              <i className="fas fa-camera"></i>
              عدسة
            </h3>
            <p className="footer-description">
              منصة عربية متخصصة في فن التصوير الفوتوغرافي. نقدم محتوى احترافي
              لمساعدة المصورين على تطوير مهاراتهم.
            </p>
            <div className="social-links">
              <a href="#" aria-label="x-Twitter">
                <i className="fab fa-x-twitter"></i>
              </a>
              <a href="#" aria-label="github">
                <i className="fab fa-github"></i>
              </a>
              <a href="#" aria-label="linkedin">
                <i className="fab fa-linkedin"></i>
              </a>
              <a href="#" aria-label="YouTube">
                <i className="fab fa-youtube"></i>
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4>روابط سريعة</h4>
            <ul>
              <li>
                <a href="/">الرئيسية</a>
              </li>
              <li>
                <a href="/blog">المدونة</a>
              </li>
              <li>
                <a href="#">من نحن</a>
              </li>
              <li>
                <a href="#">اتصل بنا</a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>التصنيفات</h4>
            <ul>
              <li>
                <a href="#">إضاءة</a>
              </li>
              <li>
                <a href="#">بورتريه</a>
              </li>
              <li>
                <a href="#">مناظر طبيعية</a>
              </li>
              <li>
                <a href="#">معالجة</a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>ابقَ على تواصل</h4>
            <p>اشترك في نشرتنا البريدية للحصول على أحدث المقالات والنصائح.</p>
            <div className="newsletter-form">
              <input type="email" placeholder="بريدك الإلكتروني" />
              <button className="btn btn-primary">اشترك</button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 عدسة - جميع الحقوق محفوظة</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

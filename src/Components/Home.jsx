import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import "../assets/style/style.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import  icon from "../assets/images/icon.jpg";
import  image1 from "../assets/images/img2.jpg";
import  image2 from "../assets/images/s1.jpg";
import  image3 from "../assets/images/s2.jpg";
import  image4 from "../assets/images/s3.jpg";
import  image5 from "../assets/images/p4.jpg";
import  image6 from "../assets/images/p3.jpg";
import  image7 from "../assets/images/p1.jpg";
import  image8 from "../assets/images/p2.jpg";
import  image9 from "../assets/images/a1.jpg";
import  image10 from "../assets/images/a2.jpg";
import  image11 from "../assets/images/c1.jpg";
import  image12 from "../assets/images/c2.jpg";
import  image13 from "../assets/images/c3.jpg";
import  image14 from "../assets/images/g1.jpg";
import  image15 from "../assets/images/g2.jpg";
import  image16 from "../assets/images/g3.jpg";
import  image17 from "../assets/images/g4.jpg";
import  image18 from "../assets/images/g5.jpg";
import  image19 from "../assets/images/g6.jpg";
import  image20 from "../assets/images/g7.jpg";
import  image21 from "../assets/images/g8.jpg";
import  image22 from "../assets/images/g9.jpg";

function Home() {
  useEffect(() => {
    let countDownDate = new Date().getTime() + (4 * 24 * 60 * 60 * 1000);

    let x = setInterval(function() {
      let now = new Date().getTime();
      let distance = countDownDate - now;

      let days = Math.floor(distance / (1000 * 60 * 60 * 24));
      let hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      let minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

      let seconds = Math.floor((distance % (1000 * 60)) / 1000);

      const daysEl = document.getElementById("days");
      const hoursEl = document.getElementById("hours");
      const minutesEl = document.getElementById("minutes");
      const secondsEl = document.getElementById("seconds");

      if (daysEl && hoursEl && minutesEl && secondsEl) {
        daysEl.innerHTML = days;
        hoursEl.innerHTML = hours;
        minutesEl.innerHTML = minutes;
        secondsEl.innerHTML = seconds;
      }

      if (distance < 0) {
        clearInterval(x);
      }
    }, 1000);

  
    return () => clearInterval(x);
  }, []);
  return (
    <>
      <nav class="navbar navbar-expand-lg bg-white shadow-sm py-3">
  <div class="container">

     <Link className="navbar-brand fw-bold d-flex align-items-center" to="/">
      <img
        src={icon}
        alt="logo"
        className="img-fluid me-2"
        loading="eager"
        style={{ width: "50px", height: "50px", borderRadius: "8px" }}
      />

      {/* CO + MIC different colors */}
      <span className="fs-4 fw-bold">
        <span style={{ color: "#0d4138ff" }}>GLO</span>
        <span style={{ color: "#cdc22fff" }}>LY</span>
      </span>
    </Link>

    

    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
      <span class="navbar-toggler-icon"></span>
    </button>

 
    <div class="collapse navbar-collapse" id="navbarNav">

      <ul class="navbar-nav mx-auto gap-1 fw-semibold text-center">

        <li class="nav-item">
          <a class="nav-link active" href="#">Home</a>
        </li>

        <li class="nav-item">
          <a class="nav-link" href="#">Shop</a>
        </li>

        <li class="nav-item">
          <a class="nav-link" href="#">Skincare</a>
        </li>
      <li class="nav-item">
          <a class="nav-link" href="#">Makeup</a>
        </li>
         <li class="nav-item">
          <a class="nav-link" href="#">Harecare</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">About us</a>
        </li>
 <li class="nav-item">
          <a class="nav-link" href="#">Blogs</a>
        </li>
      </ul>

   
      <div class="d-flex align-items-center gap-3 justify-content-center mt-3 mt-lg-0">

        <a href="#" class="text-dark">
          <i class="bi bi-search fs-5"></i>
        </a>
         <a href="#" class="text-dark">
          <i class="bi bi-person fs-5"></i>
        </a>
        <a href="#" class="text-dark">
          <i class="bi bi-bag fs-5"></i>
        </a>
       <a href="#" class="text-dark">
          <i class="bi bi-heart fs-5"></i>
        </a>
        
      </div>

    </div>

  </div>
</nav>

<section class="hero">
  <div class="container">
    <div class="row align-items-center">

    
      <div class="col-lg-6">
        <span class="hero-badge">🌿 Glow with Confidence, Shop with Trust</span>

        <h1>
          Your Ultimate <span class="highlight">Beauty</span><br/>
          & Cosmetics Hub
        </h1>
        <h6 className="text-muted">
           Discover premium beauty products designed to enhance your natural glow.
          Quality you can trust, delivered to your doorstep.
        </h6>
       
        <div class="mt-4">
          <a href="#" class="btn btn-custom">Shop Now →</a>
          <a href="#" class="link-style">View All Products</a>
        </div>
      </div>

    
      <div class="col-lg-5 mt-5 mt-lg-0">
        <div class="hero-img">

         
          <img src={image1} alt="Beauty"/>

       
          <div class="badge-floating badge-delivery bg-success text-white">
            <i class="bi bi-truck"></i> Fast Delivery
          </div>

          <div class="badge-floating badge-secure bg-success text-white">
            <i class="bi bi-shield-check"></i> Secure Payment
          </div>

        </div>
      </div>

    </div>
  </div>
</section>

<div class="marquee-container">
  <div class="marquee-content">
    🌿 24/7 Beauty Support | 🚚 Free Delivery Above ₹499 | 💚 100% Organic Products |
    ✨ Glow Naturally with Premium Skincare | 💳 Secure Payment | 🔥 Limited Time Beauty Offers |
  </div>
</div>

<section class="py-5 bg-light">
  <div class="container text-center">

   <h3 class="fw-bold mb-4text-">Our Categories</h3>
    <h2 class="fw-bold mb-4">Shop by Category</h2>

    <div class="row justify-content-center g-4">

     
      <div class="col-6 col-md-2">
        <div class="category-card">
          <img src="https://images.unsplash.com/photo-1601049676869-702ea24cfd58?auto=format&fit=crop&w=300&q=80" alt="Skincare"/>
          <h6 class="mt-3">Skincare</h6>
        </div>
      </div>

    
      <div class="col-6 col-md-2">
        <div class="category-card">
          <img src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=300&q=80" alt="Makeup"/>
          <h6 class="mt-3">Makeup</h6>
        </div>
      </div>

     
      <div class="col-6 col-md-2">
        <div class="category-card">
          <img src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=300&q=80" alt="Haircare"/>
          <h6 class="mt-3">Haircare</h6>
        </div>
      </div>

     
      <div class="col-6 col-md-2">
        <div class="category-card">
          <img src="https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=300&q=80" alt="Nailcare"/>
          <h6 class="mt-3">Nailcare</h6>
        </div>
      </div>

   
      <div class="col-6 col-md-2">
        <div class="category-card">
          <img src="https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=300&q=80" alt="Fragrances"/>
          <h6 class="mt-3">Fragrances</h6>
        </div>
      </div>

    </div>
  </div>
</section>

<section class="py-5 bg-light">
  <div class="container">
    <div class="row g-4">

      
      <div class="col-md-6">
        <div class="promo-card light-card">

          <div class="promo-content">
            <span class="badge-discount bg-warning text-dark">Flat 25% Discount</span>

            <h3 class="mt-3">
              Special <span class="highlight">Hair Care</span> Deals
            </h3>

            <p>Nourish your hair with premium care products designed for strength and shine.</p>

            <a href="#" class="btn btn-dark rounded-pill px-4">
              Shop Now →
            </a>
          </div>

          <div class="promo-img">
            <img src={image2} alt="Hair Care"/>
          </div>

        </div>
      </div>

     
      <div class="col-md-6">
        <div class="promo-card dark-card">

          <div class="promo-content text-white">
            <span class="badge-discount bg-light text-dark">Flat 20% Discount</span>

            <h3 class="mt-3">
              Save Big on <span class="highlight-light">Skincare</span>
            </h3>

            <p>Hydrate, protect, and glow with our advanced skincare essentials.
  smooth, and radiant skin.</p>

            <a href="#" class="btn btn-light rounded-pill px-4">
              Shop Now →
            </a>
          </div>

          <div class="promo-img">
            <img src={image3} alt="Skincare"/>
          </div>

        </div>
      </div>

    </div>
  </div>
</section>

<section class="py-5">
  <div class="container">
    <div class="row align-items-center">

      
      <div class="col-lg-6 text-center">
        <img 
          src={image4}
          class="img-fluid rounded shadow left-img" 
          alt="Beauty Image"
        />
      </div>
 <div class="col-lg-6">
        <small class="text-muted">About Us</small>

        <h2 class="fw-bold mt-2">
          Your Journey to <span class="highlight">Effortless Elegance</span>
        </h2>

        <p class="text-muted">
          Discover premium skincare and beauty products designed to enhance your natural glow with elegance and care.
        </p>

      
        <div class="stats-box d-flex justify-content-between text-center mt-4">

          <div>
            <h4>24+</h4>
            <p>Categories</p>
          </div>

          <div>
            <h4>2500+</h4>
            <p>Products</p>
          </div>

          <div>
            <h4>99%</h4>
            <p>Satisfied Customer</p>
          </div>

        </div>

        
        <p class="signature mt-4">Jenny Alexander</p>

      </div>
    </div>
  </div>
</section>
<section class="py-5 bg-light">
  <div class="container">

  
    <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap">
      <div>
        <small class="text-muted">Our Products</small>
        <h3 class="fw-bold">Our Best Sellers Products</h3>
      </div>
      <a href="#" class="btn btn-success rounded-pill px-3">View All Products</a>
    </div>

  
    <ul class="nav product-tabs mb-4">
      <li class="nav-item"><a class="nav-link active" href="#">All</a></li>
      <li class="nav-item"><a class="nav-link" href="#">Skincare</a></li>
      <li class="nav-item"><a class="nav-link" href="#">Makeup</a></li>
      <li class="nav-item"><a class="nav-link" href="#">Hair Care</a></li>
      <li class="nav-item"><a class="nav-link" href="#">Fragrances</a></li>
      <li class="nav-item"><a class="nav-link" href="#">Nail Care</a></li>
    </ul>

   
    <div class="row g-4">

     
      <div class="col-md-4">
        <div class="product-card">

          <div class="product-img">
            <img src={image7} alt=""/>
            <span class="discount">15% Off</span>
          </div>

          <div class="product-info">
            <small>Skin Care</small>
            <h6>SkinBoost Serum</h6>

            <div class="d-flex justify-content-between align-items-center">
              <div>
                <span class="price">$35.00</span>
                <del>$40.00</del>
              </div>
              <span class="rating">⭐ 4.9</span>
            </div>
          </div>

        </div>
      </div>

     
      <div class="col-md-4">
        <div class="product-card">

          <div class="product-img">
            <img src={image8} alt=""/>
            <span class="discount green">20% Off</span>
          </div>

          <div class="product-info">
            <small>Skin Care</small>
            <h6>Radiance Cream</h6>

            <div class="d-flex justify-content-between">
              <div>
                <span class="price">$48.00</span>
                <del>$60.00</del>
              </div>
              <span class="rating">⭐ 4.8</span>
            </div>
          </div>

        </div>
      </div>

    
      <div class="col-md-4">
        <div class="product-card">

          <div class="product-img">
            <img src="https://images.unsplash.com/photo-1601049676869-702ea24cfd58?auto=format&fit=crop&w=400&q=80" alt=""/>
            <span class="discount">30% Off</span>
          </div>

          <div class="product-info">
            <small>Skin Care</small>
            <h6>Argan Oil Glow</h6>

            <div class="d-flex justify-content-between">
              <div>
                <span class="price">$60.00</span>
                <del>$80.00</del>
              </div>
              <span class="rating">⭐ 5.0</span>
            </div>
          </div>

        </div>
      </div>

    </div>
  </div>
</section>


<section class="flash-sale py-5">
  <div class="container">
    <div class="row align-items-center text-center">

    
      <div class="col-lg-3 mb-4 mb-lg-0">
        <div class="img-box">
          <img src={image5} class="img-fluid" alt=""/>
        </div>
      </div>
      
     
      <div class="col-lg-6">
        <div class="flash-box">

          <h2 class="title">
            Flash <span>Sale!</span>
          </h2>
 <p class="small-text">Glow more, spend less with our special flash sale offers.
Upgrade your beauty routine at unbeatable prices today!</p>
                <h2 class="title">Summer <span>Glow Deals</span></h2>
          <h3 class="mb-4">🔥 Limited Time Offer</h3>
          <p class="subtitle">
            Get 25% off - Limited Time Offer!
          </p>

          <div class="countdown d-flex justify-content-center gap-2">

            <div class="time">
              <h3 id="days">04</h3>
              <p>Days</p>
            </div>

            <span>:</span>

            <div class="time">
              <h3 id="hours">14</h3>
              <p>Hours</p>
            </div>

            <span>:</span>

            <div class="time">
              <h3 id="minutes">48</h3>
              <p>Minutes</p>
            </div>

            <span>:</span>

            <div class="time">
              <h3 id="seconds">18</h3>
              <p>Seconds</p>
            </div>

          </div>

       
          <a href="#" class="btn shop-btn mt-4 bg-success rounded-pill px-3">
            Shop Now →
          </a>

        </div>
      </div>

    
      <div class="col-lg-3 mt-4 mt-lg-0">
        <div class="img-box">
          <img src={image6} class="img-fluid" alt=""/>
        </div>
      </div>

    </div>
  </div>
</section>





<div class="container py-5">
  <div class="row g-4">

    <div class="col-md-6">
      <div class="card product-card p-3">

        <div class="row g-3 align-items-center">

        
          <div class="col-5">
            <div class="product-img">
              <span class="discount-badge">50% OFF</span>
              <img src={image9} alt="" class="img-fluid"/>
            </div>
          </div>

         
          <div class="col-7">
            <small class="text-muted">Body Care</small>

            <div class="d-flex justify-content-between align-items-center">
              <h5 class="mb-1">Smooth Face Cream</h5>
              <span class="rating">⭐ 4.8</span>
            </div>

            <p class="text-muted small">
            Hydrate and nourish your skin for a soft, radiant glow.
Experience smooth, healthy skin with every application.
            </p>

            <div class="d-flex justify-content-between align-items-center">
              <div>
                <span class="price">$500.00</span>
                <span class="old-price">$840.00</span>
              </div>
             
            </div>
          </div>

        </div>
      </div>
    </div>

   
    <div class="col-md-6">
      <div class="card product-card p-3">

        <div class="row g-3 align-items-center">

         
          <div class="col-5">
            <div class="product-img">
              <span class="discount-badge">50% OFF</span>
              <img src={image10} alt="" class="img-fluid"/>
            </div>
          </div>

         
          <div class="col-7">
            <small class="text-muted">Body Care</small>

            <div class="d-flex justify-content-between align-items-center">
              <h5 class="mb-1">Smooth Body Cream</h5>
              <span class="rating">⭐ 4.8</span>
            </div>

            <p class="text-muted small">
              Rich formula that locks in moisture and restores skin smoothness.
Perfect for silky, soft skin you can feel all.
            </p>

            <div class="d-flex justify-content-between align-items-center">
              <div>
                <span class="price">$500.00</span>
                <span class="old-price">$640.00</span>
              </div>
              
            </div>
          </div>

        </div>
      </div>
    </div>

  </div>
</div>





<section class="testimonial-section position-relative">

    <div class="container">

       
        <div class="testimonial-title">
            <small>TESTIMONIALS</small>
            <h2>Testimonials from <br/> <span>Our Loyal Customers</span></h2>
        </div>

        
        <div class="profile-group d-flex justify-content-center align-items-center">
            <img src="https://randomuser.me/api/portraits/women/1.jpg"/>
            <img src="https://randomuser.me/api/portraits/women/2.jpg"/>
            <img src="https://randomuser.me/api/portraits/women/3.jpg" class="active"/>
            <img src="https://randomuser.me/api/portraits/women/4.jpg"/>
            <img src="https://randomuser.me/api/portraits/women/5.jpg"/>
        </div>

       
        <div class="testimonial-text">
            <h5>The Best Thing I've Used for My Skin!</h5>

            <p>
                I’ve never felt more confident in my skin thanks to Glowly products.
Visible results in just days—absolutely amazing!
            </p>

            <div class="rating">
                ★ ★ ★ ★ ★ <span class="text-dark ms-2">5.0</span>
            </div>

            <div class="customer-name">Sophia Cooper</div>
            <div class="customer-role">Happy Customer</div>
        </div>

    </div>
</section>

<section class="blog-section">
<div class="container">

    
    <div class="d-flex justify-content-between align-items-center mb-5">
        <div class="blog-title">
            <small>News & Blogs</small>
            <h2>Our Latest <span>News & Blogs</span></h2>
        </div>

        <a href="#" class="btn btn-custom">View All Blogs</a>
    </div>

    <div class="row g-4">

        <div class="col-md-4">
            <div class="blog-card">
                <div class="blog-img">
                    <img src={image11} alt=""/>
                    <span class="tag">Skin Care</span>
                </div>
                <div class="blog-content">
                    <p class="blog-meta">Jerry Alexander • 22 January 2025</p>
                    <h5>Natural Skincare Guide to Healthy, Radiant Skin</h5>
                    <a href="#" class="read-more">Read More</a>
                </div>
            </div>
        </div>

       
        <div class="col-md-4">
            <div class="blog-card">
                <div class="blog-img">
                    <img src={image12} alt=""/>
                    <span class="tag">Skin Care</span>
                </div>
                <div class="blog-content">
                    <p class="blog-meta">Jerry Alexander • 21 January 2025</p>
                    <h5>The Best Body Care Products for Every Skin Type</h5>
                    <a href="#" class="read-more">Read More</a>
                </div>
            </div>
        </div>

        <div class="col-md-4">
            <div class="blog-card">
                <div class="blog-img">
                    <img src={image13} alt=""/>
                    <span class="tag">Skin Care</span>
                </div>
                <div class="blog-content">
                    <p class="blog-meta">Jerry Alexander • 20 January 2025</p>
                    <h5>Why Sunscreen is Essential for Healthy Skin</h5>
                    <a href="#" class="read-more">Read More</a>
                </div>
            </div>
        </div>

    </div>

</div>
</section>

<section class="instagram-section">
<div class="container">

    <small className="fs-1">Follow Us</small>
    <h2>Follow Us On <span>Instagram</span></h2>

    <div class="insta-grid">

     
        <div class="side-grid">
            <div class="insta-img">
                <img src={image15}/>
                <div class="overlay"><i class="bi bi-instagram"></i></div>
            </div>
            <div class="insta-img">
                <img src={image16}/>
                <div class="overlay"><i class="bi bi-instagram"></i></div>
            </div>
            <div class="insta-img">
                <img src={image17}/>
                <div class="overlay"><i class="bi bi-instagram"></i></div>
            </div>
            <div class="insta-img">
                <img src={image18}/>
                <div class="overlay"><i class="bi bi-instagram"></i></div>
            </div>
        </div>

       
        <div class="insta-img center-img">
            <img src={image14}/>
            <div class="overlay"><i class="bi bi-instagram"></i></div>
        </div>

        <div class="side-grid">
            <div class="insta-img">
                <img src={image19}/>
                <div class="overlay"><i class="bi bi-instagram"></i></div>
            </div>
            <div class="insta-img">
                <img src={image20}/>
                <div class="overlay"><i class="bi bi-instagram"></i></div>
            </div>
            <div class="insta-img">
                <img src={image21}/>
                <div class="overlay"><i class="bi bi-instagram"></i></div>
            </div>
            <div class="insta-img">
                <img src={image22}/>
                <div class="overlay"><i class="bi bi-instagram"></i></div>
            </div>
        </div>

    </div>

</div>
</section>

<section class="faq-section py-5">
  <div class="container">

    <div class="text-center mb-2">
      <p class="subtitle fs-3">—FAQ</p>
      <h2 class="title">Questions?<span>Look here</span></h2>
    </div>

    <div class="accordion faq-accordion" id="faqAccordion">

      
      <div class="accordion-item">
        <h2 class="accordion-header">
          <button class="accordion-button" data-bs-toggle="collapse" data-bs-target="#faq1">
            Are Glowly products suitable for all skin types?
          </button>
        </h2>
        <div id="faq1" class="accordion-collapse collapse show" data-bs-parent="#faqAccordion">
          <div class="accordion-body">
            Yes, our products are carefully formulated to suit all skin types, including sensitive skin.
          </div>
        </div>
      </div>

     
      <div class="accordion-item">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#faq2">
            Are your skincare products made with natural ingredients?
          </button>
        </h2>
        <div id="faq2" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body">
            Absolutely! Glowly products are crafted using high-quality natural and skin-friendly ingredients.
          </div>
        </div>
      </div>

      <div class="accordion-item">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#faq3">
            How long does it take to see results?
          </button>
        </h2>
        <div id="faq3" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body">
            Results may vary, but most users notice visible improvements within a few days of regular use.
          </div>
        </div>
      </div>

         <div class="accordion-item">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#faq4">
            Do you offer delivery across India?
          </button>
        </h2>
        <div id="faq4" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body">
            Yes, we deliver across India with fast and reliable shipping options.
          </div>
        </div>
      </div>

   
      <div class="accordion-item">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#faq5">
            What payment methods do you accept?
          </button>
        </h2>
        <div id="faq5" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body">
            We accept UPI, credit/debit cards, net banking, and cash on delivery (COD).
          </div>
        </div>
      </div>

      <div class="accordion-item">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#faq6">
            Can I return or exchange a product?
          </button>
        </h2>
        <div id="faq6" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body">
            Yes, we offer easy returns and exchanges within the specified return period for unused products.
          </div>
        </div>
      </div>

    </div>
  </div>
</section>
<section class="feature-section">
<div class="container">

    <div class="row text-center text-md-start">


        <div class="col-md-4 feature-border">
            <div class="feature-box">
                <div class="feature-icon">
                    <i class="bi bi-box-seam"></i>
                </div>
                <div class="feature-text">
                    <h6>Free Shipping</h6>
                    <p>Free shipping for orders over $50</p>
                </div>
            </div>
        </div>

        
        <div class="col-md-4 feature-border">
            <div class="feature-box">
                <div class="feature-icon">
                    <i class="bi bi-credit-card"></i>
                </div>
                <div class="feature-text">
                    <h6>Flexible Payment</h6>
                    <p>Multiple secure payment methods</p>
                </div>
            </div>
        </div>

        
        <div class="col-md-4">
            <div class="feature-box">
                <div class="feature-icon">
                    <i class="bi bi-headset"></i>
                </div>
                <div class="feature-text">
                    <h6>24/7 Support</h6>
                    <p>We support online all day</p>
                </div>
            </div>
        </div>

    </div>

</div>
</section>

<section class="newsletter-section">
<div class="container">

    <small className="fs-2">Get Newsletter</small>

    <h2>
        Subscribe to Our Newsletter to <br/>
        Get <span>Updates</span> on Our <span>Latest</span> Offers
    </h2>

    <p>Get 20% off on your first order just by subscribing to our newsletter</p>

    
    <form class="newsletter-form">
        <input type="email" placeholder="Enter Email Address" required/>
        <br></br>
     <button type="submit">Subscribe</button>
    </form>

</div>
</section>




<footer class="footer-section">
  <div class="container">
    <div class="row">
 <div class="col-md-3 mb-4">
        <h5 class="fw-bold "> GLOWLY🌸</h5>
        <p>
         Glowly brings you premium skincare and beauty products crafted to  your natural glow🧴.
        </p>
        <div class="social-icons">
          <a href="#"><i class="fab fa-facebook-f"></i></a>
          <a href="#"><i class="fab fa-instagram"></i></a>
          <a href="#"><i class="fab fa-twitter"></i></a>
          <a href="#"><i class="fab fa-youtube"></i></a>
        </div>
      </div>

      
      <div class="col-md-2 mb-4">
        <h5>Company</h5>
        <ul>
          <li><a href="#">About Us</a></li>
          <li><a href="#">Blogs</a></li>
          <li><a href="#">Contact Us</a></li>
          <li><a href="#">Career</a></li>
        </ul>
      </div>

  
      <div class="col-md-3 mb-4">
        <h5>Customer Service</h5>
        <ul>
          <li><a href="#">My Account</a></li>
          <li><a href="#">Track Order</a></li>
          <li><a href="#">Return</a></li>
          <li><a href="#">FAQ</a></li>
        </ul>
      </div>

  
      <div class="col-md-3 mb-4">
        <h5>Contact Info</h5>
        <p><i class="fas fa-phone"></i> +91 98765 43210</p>
        <p><i class="fas fa-envelope"></i> info@email.com</p>
        <p><i class="fas fa-map-marker-alt"></i> Bangalore, India</p>
      </div>

    </div>
  </div>
  
</footer>
    </>
  );
}

export default Home;
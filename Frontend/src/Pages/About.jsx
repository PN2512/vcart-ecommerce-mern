import React, { useEffect, useState } from "react";
import Carousel from "react-bootstrap/Carousel";
import "./About.css";

const countersData = [
  { label: "Happy Customers", value: 12000 },
  { label: "Countries Shipped To", value: 20 },
  { label: "Collections Released", value: 65 },
];

const timelineData = [
  { year: 2015, title: "Founded", description: "Our brand started with a vision for premium fashion." },
  { year: 2017, title: "First Collection", description: "Launched our debut collection of timeless pieces." },
  { year: 2020, title: "Global Expansion", description: "Shipping to 10+ countries worldwide." },
  { year: 2023, title: "Sustainability", description: "Introduced eco-friendly materials." },
];

const testimonials = [
  { type: "text", name: "Emma R.", text: "Love the designs! High quality and stylish.", rating: 5 },
  { type: "video", src: "Frontend/src/assets/Video/animationVideo1.mp4", name: "Liam P.", text: "Watch our fashion demo.", rating: 5 },
  { type: "text", name: "Sophia W.", text: "Fast shipping and beautiful products.", rating: 5 },
];

const Counter = ({ value }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    const duration = 2000;
    const incrementTime = 20;
    const step = Math.ceil(end / (duration / incrementTime));

    const counter = setInterval(() => {
      start += step;
      if (start >= end) {
        start = end;
        clearInterval(counter);
      }
      setCount(start);
    }, incrementTime);

    return () => clearInterval(counter);
  }, [value]);

  return <span>{count.toLocaleString()}</span>;
};

const About = () => {
  return (
    <div className="about-page">

      {/* Hero Section */}
      <section className="hero-section d-flex align-items-center justify-content-center text-center text-white">
        <div className="hero-content">
          <h1 className="display-4 fw-bold hero-title">Style Meets Sustainability</h1>
          <p className="lead hero-subtitle mb-4">Premium fashion for the conscious soul</p>
          <button className="btn btn-light btn-lg hero-btn text-center ">Explore Collection</button>
        </div>
      </section>

      {/* Counters Section */}
      <section className="counters-section py-5 bg-light text-center">
        <div className="container">
          <div className="row">
            {countersData.map((counter, idx) => (
              <div key={idx} className="col-md-4 mb-4">
                <h2 className="display-5 counter-number"><Counter value={counter.value} /></h2>
                <p className="fs-5 counter-label">{counter.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="timeline-section py-5">
        <div className="container">
          <h2 className="text-center display-5 mb-5 timeline-title">Our Story</h2>
          <div className="timeline">
            {timelineData.map((event, idx) => (
              <div key={idx} className={`timeline-item ${idx % 2 === 0 ? 'left' : 'right'}`}>
                <div className="timeline-content p-4 shadow rounded bg-white hover-shadow">
                  <h4>{event.title}</h4>
                  <span className="text-muted">{event.year}</span>
                  <p>{event.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section (Video + Text) */}
      <section className="testimonials-section py-5 bg-light">
        <div className="container">
          <h2 className="text-center display-5 mb-5">What Our Customers Say</h2>
          <Carousel indicators={false} interval={5000}>
            {testimonials.map((t, idx) => (
              <Carousel.Item key={idx}>
                <div className="text-center px-4">
                  {t.type === "text" ? (
                    <>
                      <p className="fs-5 fst-italic mb-3">"{t.text}"</p>
                      <h5 className="fw-bold">{t.name}</h5>
                    </>
                  ) : (
                    <div className="video-carousel">
                      <video src={t.src} controls />
                      <h5 className="fw-bold mt-3">{t.name}</h5>
                      <p>{t.text}</p>
                    </div>
                  )}
                  <p className="text-warning fs-4">{'★'.repeat(Math.floor(t.rating))}</p>
                </div>
              </Carousel.Item>
            ))}
          </Carousel>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section py-5 text-center text-white">
        <h2 className="display-5 mb-4 cta-title">Join Our Fashion Revolution</h2>
        <button className="btn btn-light btn-lg cta-btn">Shop Now</button>
      </section>

    </div>
  );
};

export default About;
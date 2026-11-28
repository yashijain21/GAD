import React from 'react';

function homeMarkup({ header, footer }) {
  return `${header()}<main>
    <section class="home-video-hero" data-slide="orthopedics">
      <video class="home-video-hero-media" autoplay muted loop playsinline preload="metadata" poster="/orthopedic-hero-banner.png" aria-hidden="true">
        <source src="/Hero-Video.mp4" type="video/mp4">
      </video>
      <div class="home-video-hero-shade" aria-hidden="true"></div>
      <div class="wrap home-video-hero-inner">
        <div class="home-video-hero-copy">
          <div class="home-hero-kicker"><span class="home-hero-kicker-mark"><img id="heroTagLogo" src="/joint-replacement-logo.png" alt=""></span><span id="heroTag">ORTHOPEDIC CARE</span><span class="home-hero-kicker-divider"></span><span class="home-hero-location">JANAKPURI · WEST DELHI</span></div>
          <p class="home-hero-doctorline"><span id="heroDoctorName">Dr. Parvinder Singh Arora</span><span id="heroDoctorSpecialty">Orthopaedics</span></p>
          <h1 id="heroTitle">Thoughtful care. A stronger next step.</h1>
          <p class="home-video-hero-description" id="heroText">Orthopedic consultations for joint, bone and mobility concerns, with care guided by Dr. Parvinder Singh Arora.</p>
          <div class="home-video-hero-actions"><a class="btn" id="heroCta" href="/appointment/"><span id="heroCtaLabel">Book an appointment</span><span data-react-icon="arrow-out"></span></a><a class="home-hero-secondary-link" href="/treatments/">Explore treatments <span data-react-icon="arrow-right"></span></a></div>
          <a class="home-hero-phone" href="tel:+919871189004"><span data-react-icon="phone"></span> +91 98711 89004</a>
          <div class="home-video-hero-proof"><span>Experienced specialists</span><span>Personalised consultations</span><span>Two care teams</span></div>
        </div>
        <div class="home-video-hero-controls" aria-label="Homepage feature slides">
          <span class="hero-slide-count"><span id="heroSlideNumber">01</span> / 02</span>
          <button class="arrow" id="prev" type="button" aria-label="Previous feature"><span data-react-icon="chevron-left"></span></button>
          <button class="arrow" id="next" type="button" aria-label="Next feature"><span data-react-icon="chevron-right"></span></button>
        </div>
      </div>
      <a class="home-hero-scroll" href="#care"><span>Scroll to explore</span><span aria-hidden="true"></span></a>
    </section>

    <section class="home-proof-band" id="care" aria-label="Care at GAD Clinics"><div class="wrap home-proof-grid">
      <div><span class="home-proof-icon" data-react-icon="doctor"></span><span><b>Specialist-led care</b><small>Consultations with experienced clinicians</small></span></div>
      <div><span class="home-proof-icon" data-react-icon="medical"></span><span><b>Two care teams</b><small>Orthopaedics and IVF &amp; gynaecology</small></span></div>
      <div><span class="home-proof-icon" data-react-icon="location"></span><span><b>Janakpuri clinic</b><small>Care close to home in West Delhi</small></span></div>
      <div><span class="home-proof-icon" data-react-icon="heart"></span><span><b>Care with clarity</b><small>Understand options and next steps</small></span></div>
    </div></section>

    <section class="home-about-section" id="about"><div class="wrap home-about-grid">
      <div class="home-about-visual"><img src="/specialists-combined.png" alt="GAD Clinics orthopaedic and IVF specialists" loading="lazy"><div class="home-about-image-note"><span class="eyebrow">GAD ADVANCED CLINICS</span><b>Two specialties, one caring team.</b><span>Janakpuri · West Delhi</span></div></div>
      <div class="home-about-copy"><span class="eyebrow">ABOUT GAD CLINICS</span><h2>Thoughtful care for every new beginning.</h2><p>GAD Advanced Ortho Gynae &amp; Infertility Clinics brings orthopaedic, fertility and women’s health consultations together in Janakpuri.</p><p>Our specialist teams are led by Dr. Parvinder Singh Arora and Dr. Simrandeep Kaur. We take time to understand your concerns and explain the care options that may suit you.</p><div class="home-about-facts"><div><b>02</b><span>Specialist care teams</span></div><div><b>01</b><span>Clinic in Janakpuri</span></div><div><b>Care</b><span>Planned around you</span></div></div><a class="home-inline-link" href="/about/">Learn about GAD Clinics <span data-react-icon="arrow-right"></span></a></div>
    </div></section>

    <section class="home-speciality-section" id="specialities"><div class="wrap">
      <div class="home-section-heading"><div><span class="eyebrow">OUR SPECIALITIES</span><h2>Care across two connected disciplines.</h2><p>Meet the team for the care you are looking for.</p></div><a class="home-inline-link" href="/specialities/">Explore specialities <span data-react-icon="arrow-right"></span></a></div>
      <div class="home-speciality-cards">
        <a class="home-speciality-card home-speciality-ortho" href="/specialities/orthopedics/"><img src="/orthopedic-hero.png" alt="Orthopaedic consultation at GAD Clinics" loading="lazy"><span class="home-speciality-card-shade"></span><span class="home-speciality-card-content"><small>ORTHOPAEDICS</small><b>Move with confidence.</b><span>Joint, bone and mobility care <span data-react-icon="arrow-right"></span></span></span></a>
        <a class="home-speciality-card home-speciality-ivf" href="/specialities/ivf-gynaecology/"><img src="/ivf-hero.png" alt="Fertility and gynaecology care at GAD Clinics" loading="lazy"><span class="home-speciality-card-shade"></span><span class="home-speciality-card-content"><small>IVF &amp; GYNAECOLOGY</small><b>Care for your next chapter.</b><span>Fertility, pregnancy and women’s health <span data-react-icon="arrow-right"></span></span></span></a>
      </div>
    </div></section>

    <section class="home-treatments-section" id="treatments"><div class="wrap">
      <div class="home-section-heading"><div><span class="eyebrow">TREATMENTS &amp; SERVICES</span><h2>Advanced care for better living.</h2><p>Explore the services offered by our orthopaedic and IVF &amp; gynaecology teams.</p></div><a class="home-inline-link" href="/treatments/">View all treatments <span data-react-icon="arrow-right"></span></a></div>
      <div class="home-treatment-cards">
        <a href="/treatments/orthopaedics/knee-replacement/janakpuri/"><img src="/knee-assessment.png" alt="Knee assessment by an orthopaedic clinician" loading="lazy"><span><small>ORTHOPAEDICS</small><b>Joint replacement</b><span>Assessment and care planning</span><i data-react-icon="arrow-right"></i></span></a>
        <a href="/treatments/ivf/ivf-treatment/janakpuri/"><img src="/ivf-hero.png" alt="IVF and fertility care" loading="lazy"><span><small>FERTILITY CARE</small><b>IVF treatment</b><span>Guidance through your options</span><i data-react-icon="arrow-right"></i></span></a>
        <a href="/treatments/ivf/infertility-care/janakpuri/"><img src="/ivf-hero-banner.png" alt="Fertility specialist consultation" loading="lazy"><span><small>FERTILITY CARE</small><b>Infertility care</b><span>Personalised fertility evaluation</span><i data-react-icon="arrow-right"></i></span></a>
        <a href="/treatments/ivf/pregnancy-care/janakpuri/"><img src="/mobile-ivf-hero.png" alt="Pregnancy care at GAD Clinics" loading="lazy"><span><small>WOMEN’S HEALTH</small><b>Pregnancy care</b><span>Support through each stage</span><i data-react-icon="arrow-right"></i></span></a>
      </div>
    </div></section>

    <section class="home-doctors-section" id="doctors"><div class="wrap">
      <div class="home-section-heading home-doctors-section-heading"><div><span class="eyebrow">MEET YOUR SPECIALISTS</span><h2>Experienced doctors. Personal care.</h2><p>Get to know the clinicians who will guide your consultation.</p></div><a class="home-inline-link" href="/doctors/">Meet the full team <span data-react-icon="arrow-right"></span></a></div>
      <div class="home-doctor-feature-grid">
        <article class="home-doctor-feature"><div class="home-doctor-feature-photo"><img src="/dr-parvinder-singh-arora.png" alt="Dr. Parvinder Singh Arora" loading="lazy"><span>ORTHOPAEDICS</span></div><div class="home-doctor-feature-copy"><span class="eyebrow">ORTHOPAEDIC SURGEON</span><h3>Dr. Parvinder Singh Arora</h3><p>Consultations for joint replacement, orthopaedic conditions and mobility concerns.</p><a class="home-inline-link" href="/doctors/dr-parvinder-singh-arora/">View doctor profile <span data-react-icon="arrow-right"></span></a></div></article>
        <article class="home-doctor-feature home-doctor-feature-ivf"><div class="home-doctor-feature-photo"><img src="/dr-simrandeep-kaur.png" alt="Dr. Simrandeep Kaur" loading="lazy"><span>IVF &amp; GYNAECOLOGY</span></div><div class="home-doctor-feature-copy"><span class="eyebrow">FERTILITY &amp; WOMEN’S HEALTH</span><h3>Dr. Simrandeep Kaur</h3><p>Fertility, pregnancy and gynaecology consultations with clear, compassionate guidance.</p><a class="home-inline-link" href="/doctors/dr-simrandeep-kaur/">View doctor profile <span data-react-icon="arrow-right"></span></a></div></article>
      </div>
    </div></section>

    <section class="home-trust-reviews"><div class="wrap home-trust-reviews-grid">
      <div class="home-trust-panel"><span class="eyebrow">THE GAD APPROACH</span><h2>Your trust. Our commitment.</h2><p>We believe good care starts with listening, a careful assessment and a clear conversation about next steps.</p><div class="home-trust-points"><div><span data-react-icon="doctor"></span><b>Specialist-led<br>consultations</b></div><div><span data-react-icon="heart"></span><b>Personalised<br>care planning</b></div><div><span data-react-icon="medical"></span><b>Two focused<br>care teams</b></div><div><span data-react-icon="location"></span><b>Care in<br>Janakpuri</b></div></div><a class="home-inline-link" href="/about/">Our approach to care <span data-react-icon="arrow-right"></span></a></div>
      <div class="home-testimonial-panel"><div class="testimonial-heading"><div><span class="eyebrow">PATIENT EXPERIENCES</span><h2>Words from our patients.</h2></div><a class="home-inline-link" href="/reviews/">All reviews <span data-react-icon="arrow-right"></span></a></div><article class="home-quote"><div class="review-stars" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“Dr. Parvinder Singh Arora is knowledgeable and diagnosed my condition accurately. He took the time to listen to my concerns, explained everything thoroughly, and made sure I was comfortable with the treatment plan.”</blockquote><b>Suraj Prajapati <span>Patient review · 5/5</span></b></article><article class="home-quote home-quote-secondary"><div class="review-stars" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“I'm grateful to Dr. Simrandeep for guiding me smoothly through my pregnancy journey. Her expertise and compassionate care ensured all my doubts were addressed.”</blockquote><b>Ankita Kashyap <span>Patient review · 5/5</span></b></article><p class="disclaimer">Patient experiences are individual and do not guarantee a particular treatment outcome.</p></div>
    </div></section>

    <section class="home-patient-journey"><div class="wrap journey-layout"><div><span class="eyebrow">YOUR PATIENT JOURNEY</span><h2>A clear next step, at every stage.</h2><p>Choose a specialty, send an appointment request and the clinic will contact you to confirm availability.</p><a class="home-inline-link" href="/appointment/">Request an appointment <span data-react-icon="arrow-right"></span></a></div><ol class="journey-steps"><li><span>01</span><div><b>Choose a specialty</b><p>Orthopaedics or IVF &amp; Gynaecology.</p></div></li><li><span>02</span><div><b>Request a consultation</b><p>Share your preferred date and contact details.</p></div></li><li><span>03</span><div><b>Hear from the clinic</b><p>The team will contact you to confirm availability.</p></div></li></ol></div></section>

    <section class="home-gallery-section"><div class="wrap"><div class="home-section-heading"><div><span class="eyebrow">A LOOK INSIDE GAD CLINICS</span><h2>Designed around your care.</h2><p>A welcoming place for clear conversations and specialist consultations.</p></div><a class="home-inline-link" href="/contact/">Plan your visit <span data-react-icon="arrow-right"></span></a></div><div class="home-gallery-grid"><figure><img src="/about-clinic.png" alt="Care at GAD Clinics" loading="lazy"><figcaption>Care for every step forward</figcaption></figure><figure><img src="/orthopedic-hero-banner.png" alt="Orthopaedic consultation" loading="lazy"><figcaption>Orthopaedic consultations</figcaption></figure><figure><img src="/ivf-hero-banner.png" alt="Fertility specialist at GAD Clinics" loading="lazy"><figcaption>Fertility and women’s health</figcaption></figure></div></div></section>

    <section class="home-faq"><div class="wrap home-faq-layout"><div><span class="eyebrow">GOOD TO KNOW</span><h2>Questions, answered.</h2><p>Our clinic team can help direct your enquiry to the right specialist.</p><a class="home-inline-link" href="/contact/">Get in touch <span data-react-icon="arrow-right"></span></a></div><div class="faq"><details><summary>What services are available at GAD Clinics?<span class="faq-toggle-icon"><span data-react-icon="plus" class="faq-plus"></span><span data-react-icon="minus" class="faq-minus"></span></span></summary><p>Orthopaedic consultations and joint care, alongside IVF, fertility, gynaecology and pregnancy care in Janakpuri.</p></details><details><summary>How do I choose a specialist?<span class="faq-toggle-icon"><span data-react-icon="plus" class="faq-plus"></span><span data-react-icon="minus" class="faq-minus"></span></span></summary><p>Select Orthopaedics or IVF &amp; Gynaecology in the appointment request. You may also choose a preferred doctor.</p></details><details><summary>Can I request a particular appointment date?<span class="faq-toggle-icon"><span data-react-icon="plus" class="faq-plus"></span><span data-react-icon="minus" class="faq-minus"></span></span></summary><p>Yes. Share your preferred date in the request form. The clinic will contact you to confirm availability.</p></details><details><summary>Does submitting the form confirm my appointment?<span class="faq-toggle-icon"><span data-react-icon="plus" class="faq-plus"></span><span data-react-icon="minus" class="faq-minus"></span></span></summary><p>No. This form submits a request. The clinic must contact you to confirm the appointment.</p></details></div></div></section>

    <section class="home-booking-section"><div class="wrap home-booking-panel"><div><span class="eyebrow">YOUR NEXT STEP</span><h2>Let’s talk about your care.</h2><p>Tell us what you need and the clinic team will help direct your request to the right specialist.</p><div class="home-booking-contact"><a href="tel:+919871189004"><span data-react-icon="phone"></span> +91 98711 89004</a><span><span data-react-icon="location"></span> Janakpuri, West Delhi</span></div></div><a class="btn" href="/appointment/">Request a consultation <span data-react-icon="arrow-out"></span></a></div></section>
  </main>${footer()}`;
}

export default function Home({ header, footer, renderMarkup }) {
  return <>{renderMarkup(homeMarkup({ header, footer }))}</>;
}

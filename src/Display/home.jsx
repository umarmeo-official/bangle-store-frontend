import React, { useState, useRef } from 'react';
import { Header } from '../components/Header';
import { HeroSlider } from '../components/Hero';
import { OurCollections } from '../components/Collection';
import { Products } from '../components/Products';
import { About } from '../components/About';
import { Blog } from '../components/Blog';
import { TrustBrand } from '../components/Trust_brand';
import { WhyShop } from '../components/Why_shop';
import { Footer } from '../components/Footer';
import { ContactUs } from '../components/ContactUs';

export function Home() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState(""); 
  
  const productsSectionRef = useRef(null);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setSearchQuery(""); 
    
    if (productsSectionRef.current) {
      productsSectionRef.current.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
      });
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (productsSectionRef.current) {
      productsSectionRef.current.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
      });
    }
  };

  return (
    <>
      <Header onSearch={handleSearch} />

      <section id="home">
        <HeroSlider />
      </section>

      <section id="collections">
        <OurCollections onCategorySelect={handleCategoryChange} />
      </section>

      <section id="products" ref={productsSectionRef}>
        <Products activeFilter={selectedCategory} searchQuery={searchQuery} />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="blog">
        <Blog />
      </section>

      <TrustBrand />
      <WhyShop />

      <section id="contact">
        <ContactUs />
      </section>

      <Footer />
    </>
  );
}
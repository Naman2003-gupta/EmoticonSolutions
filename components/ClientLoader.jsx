"use client"; // Mark this as a client component

import React, { useState, useEffect } from "react";
import Preloader from "@/components/PreLoader";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";

const ClientLoader = ({ children }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000); // Simulate loading
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {loading ? (
        <Preloader />
      ) : (
        <>
          <Header />
          {children}
          <Footer />
        </>
      )}
    </>
  );
};

export default ClientLoader;

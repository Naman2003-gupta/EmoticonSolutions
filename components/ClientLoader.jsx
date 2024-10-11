"use client";

import React, { useState, useEffect } from "react";
import Preloader from "@/components/Preloader";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";

const ClientLoader = ({ children }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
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

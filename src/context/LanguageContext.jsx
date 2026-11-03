import React, { createContext, useContext, useState } from "react";

const LanguageContext = createContext();

export const translations = {
  ID: {
    nav: {
      home: "Beranda",
      about: "Tentang",
      projects: "Proyek",
      contact: "Kontak",
    },
    hero: {
      badge: "AVAILABLE FOR WORK",
      role1: "Seorang",
      role2: "Data Analyst",
      role3: "Front-end Developer",
      description: "Saya menggabungkan kekuatan analisis data dan pengembangan web antarmuka untuk mengubah data kompleks menjadi visualisasi interaktif serta dashboard web yang intuitif, cepat, dan mudah dipahami.",
      btnProjects: "Lihat Proyek",
      btnContact: "Kontak Saya",
    },
    about: {
      title: "Tentang Saya",
      p1_1: "Saya ",
      p1_name: "Helmeira Putri Addiesty ",
      p1_2: "Saya adalah seorang Data Analyst & Front-end Developer yang berfokus pada pengolahan data dan pengembangan antarmuka web modern. Saya memiliki ketertarikan yang besar dalam mengubah data mentah menjadi wawasan bisnis yang bernilai, serta menyajikannya melalui visualisasi interaktif dan dashboard intuitif yang memberikan pengalaman pengguna yang mudah, nyaman, dan efisien..",
      p2: "Saya memiliki pengalaman dalam mengolah dan menganalisis data menggunakan SQL, Python, serta spreadsheet/BI tools, sekaligus mengintegrasikan kemampuan analisis tersebut dengan teknologi pengembangan web modern seperti HTML. Saya juga memiliki kemampuan dalam merancang antarmuka dan pengalaman pengguna (UI/UX) menggunakan Figma."
    },
    portfolio: {
      skillsTitle1: "Skills &",
      skillsTitle2: "Technologies",
      tabProjects: "Semua Proyek",
      tabCertificates: "Sertifikat",
    },
    contact: {
      title1: "Mari",
      title2: "Terhubung",
      headerDesc: "Saya terbuka untuk kolaborasi, proyek baru, dan kesempatan membangun solusi digital bersama.",
      subHeader: "MARI MEMULAI PERCAKAPAN",
      boxTitle: "Kontak Saya",
      boxSub: "Mari terhubung.",
      boxDesc: "Hubungi saya melalui form ini. Saya siap berdiskusi tentang proyek, kolaborasi, atau peluang kerja baru.",
      labelName: "Nama Pengirim",
      phName: "Nama Anda",
      labelEmail: "Alamat Email",
      phEmail: "name@email.com",
      labelMessage: "Pesan",
      phMessage: "Ceritakan proyek atau ide Anda...",
      btnSend: "Kirim Pesan",
      btnSending: "Mengirim...",
      alertTitle: "Pesan Terkirim!",
      alertText: "Terima kasih, saya akan segera membalas email Anda."
    }
  },
  EN: {
    nav: {
      home: "Home",
      about: "About",
      projects: "Projects",
      contact: "Contact",
    },
    hero: {
      badge: "AVAILABLE FOR WORK",
      role1: "Data",
      role2: "Front End Developer",
      role3: "UI/UX",
      description: "I combine the strengths of data analytics and front-end web development to transform complex data into interactive visualizations and intuitive, fast, and user-friendly web dashboards.",
      btnProjects: "View Projects",
      btnContact: "Contact Me",
    },
    about: {
      title: "About Me",
      p1_1: "I am ",
      p1_name: "Helmeira Putri",
      p1_2: ", I am a Data Analyst & Front-end Developer focused on data processing and the development of modern web interfaces. I have a strong interest in transforming raw data into valuable business insights while presenting them through interactive visualizations and intuitive dashboards that provide a seamless and user-friendly experience. ubah ke bahasa indonesia.",
      p2: "I am experienced in processing and analyzing data using SQL, Python, and spreadsheet/BI tools, while integrating my analytical skills with modern web technologies such as HTML. I am also proficient in designing user interfaces and user experiences (UI/UX) using Figma."
    },
    portfolio: {
      skillsTitle1: "Skills &",
      skillsTitle2: "Technologies",
      tabProjects: "All Projects",
      tabCertificates: "Certificates",
    },
    contact: {
      title1: "Let's",
      title2: "Connect",
      headerDesc: "I am open to collaborations, new projects, and opportunities to build digital solutions together.",
      subHeader: "START A CONVERSATION",
      boxTitle: "Contact Me",
      boxSub: "Let's connect.",
      boxDesc: "Reach out to me via this form. I'm ready to discuss projects, collaborations, or new work opportunities.",
      labelName: "Sender Name",
      phName: "Your Name",
      labelEmail: "Email Address",
      phEmail: "name@email.com",
      labelMessage: "Message",
      phMessage: "Tell me about your project or idea...",
      btnSend: "Send Message",
      btnSending: "Sending...",
      alertTitle: "Message Sent!",
      alertText: "Thank you, I will get back to your email as soon as possible."
    }
  }
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => localStorage.getItem("lang") || "ID");

  const toggleLanguage = () => {
    const nextLang = lang === "ID" ? "EN" : "ID";
    setLang(nextLang);
    localStorage.setItem("lang", nextLang);
  };

  return (
    <LanguageContext.Provider value={{ lang, toggleLanguage, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
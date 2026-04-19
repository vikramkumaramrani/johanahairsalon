export const translations = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      gallery: "Gallery",
      booking: "Booking",
      contact: "Contact",
      bookNow: "Book Now",
      lang: "Language"
    },
    hero: {
      welcome: "Welcome to Luxury",
      title1: "Look",
      title2: "Beautiful",
      title3: "Feel",
      title4: "Confident",
      subtitle: "Experience the finest hair care and styling in Atlanta. Our expert stylists are here to transform your look and boost your confidence.",
      ctaBook: "Book Appointment Now",
      ctaExplore: "Explore Services",
      scroll: "Scroll"
    },
    about: {
      title: "Our Story",
      heading1: "Crafting Confidence Through",
      heading2: "Artistic Haircare",
      p1: "At Johana's Hair Salon, we believe that your hair is your ultimate accessory. Founded in Atlanta, our salon has been a beacon of luxury and style for over 15 years.",
      p2: "Our professional team is dedicated to providing high-quality services using premium products like L'Oréal and Matrix. We don't just cut hair; we curate experiences that leave you feeling empowered and radiant.",
      stats: {
        clients: "Happy Clients",
        years: "Years Experience",
        quality: "Quality Service",
        stylists: "Expert Stylists",
        yearsLabel: "Years of Excellence"
      }
    },
    services: {
      tag: "Exquisite Services",
      title: "Our Specializations",
      p: "From precision cuts to revolutionary color techniques, our menu is designed to cater to your specific hair needs.",
      bookNow: "BOOK NOW",
      startsFrom: "Starts from"
    },
    booking: {
      tag: "Reservation",
      title1: "Schedule Your",
      title2: "Transformation",
      p: "Secure your spot at Johana's Hair Salon. Our team is ready to provide you with a world-class experience.",
      location: "Location",
      successTitle: "Appointment Requested!",
      successP: "Thank you, {name}. We'll contact you shortly to confirm your booking for {date} at {time}.",
      form: {
        name: "Your Name",
        phone: "Phone Number",
        email: "Email Address",
        selectService: "Select Service",
        selectTime: "Select Time",
        submit: "Confirm Appointment",
        processing: "Processing...",
        note: "* We will reach out to you via phone or email within 24 hours to confirm your final booking details."
      }
    },
    gallery: {
      tag: "Art Gallery",
      title1: "Unveiling",
      title2: "Excellence",
      loading: "Loading Gallery...",
      style: "Modern Style",
      loc: "Atlanta Excellence"
    },
    testimonials: {
      tag: "Kind Words",
      title: "Client Testimonials"
    },
    builder: {
      tag: "Interactive Tool",
      title1: "Build Your",
      title2: "Signature Style",
      p: "Select your desired combinations to get an estimated price for your next transformation. Prices are estimates and may vary based on hair length and complexity.",
      step1: "Step 1: Base Service",
      step2: "Step 2: Choose Color",
      step3: "Step 3: Add Treatment",
      estimate: "Your Estimate",
      base: "Base Service",
      cta: "Book This Combination"
    },
    contact: {
      tag: "Get In Touch",
      title: "Contact Us",
      location: "Our Location",
      address: "Atlanta, Georgia",
      addressSub: "30303 - Downtown District",
      hours: "Business Hours",
      support: "Support",
      form: {
        name: "Full Name",
        email: "Email Address",
        msg: "Your Message",
        submit: "Send Message"
      }
    },
    footer: {
      p: "Excellence in haircare and styling since 2010. Your beauty is our professional commitment based in Atlanta. Visit Johana's Hair Salon for the best results.",
      rights: "All rights reserved. Designed for Excellence.",
      privacy: "Privacy Policy",
      terms: "Terms of Service"
    },
    popup: {
      tag: "Welcome Special",
      title: "10% OFF Your First Visit",
      p: "Join the Johana's family and experience luxury for less. Book your first appointment today and mention this offer.",
      cta: "Claim My Discount",
      later: "Maybe Later"
    },
    whatsapp: {
      message: "Hi, I want to book an appointment at Johana's Hair Salon",
      tooltip: "Chat with us!"
    },
    builderData: {
      colors: [
        { name: 'One-step Color', price: 80 },
        { name: 'Two-step Color', price: 120 },
        { name: 'Balayage', price: 180 },
        { name: 'Glazed', price: 60 },
        { name: 'None', price: 0 },
      ],
      treatments: [
        { name: 'Keratin', price: 200 },
        { name: 'Deep Conditioner', price: 40 },
        { name: 'Hair Relaxant', price: 150 },
        { name: 'None', price: 0 },
      ]
    },
    servicesData: [
      {
        id: 'haircut-women',
        name: 'Women Haircuts',
        category: 'Haircut',
        description: 'Professional precision cutting with or without styling.',
        image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800',
      },
      {
        id: 'haircut-men',
        name: 'Men Haircuts',
        category: 'Haircut',
        description: 'Modern and classic cuts for a sharp, clean look.',
        image: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=800',
      },
      {
        id: 'haircut-children',
        name: 'Children Haircuts',
        category: 'Haircut',
        description: 'Gentle and fun haircuts for our youngest clients.',
        image: 'https://images.unsplash.com/photo-1519701548185-ee2913074424?auto=format&fit=crop&q=80&w=800',
      },
      {
        id: 'softening-keratin',
        name: 'Softening / Keratin Treatments',
        category: 'Treatment',
        description: 'Smooth, frizz-free hair with our premium keratin options.',
        image: 'https://images.unsplash.com/photo-1522337660859-02f6ca25027a?auto=format&fit=crop&q=80&w=800',
      },
      {
        id: 'hair-dye',
        name: 'Hair Dye (Matrix & L\'Oréal)',
        category: 'Color',
        description: 'Expert coloring using world-class brands for vibrant results.',
        image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&q=80&w=800',
      },
      {
        id: 'balayage',
        name: 'Balayage / Glazed / Aluminum',
        category: 'Color',
        description: 'Exquisite hand-painted highlights for a natural, sunkissed look.',
        image: 'https://images.unsplash.com/photo-1492162300535-32bd909ccf7a?auto=format&fit=crop&q=80&w=800',
      },
      {
        id: 'extensions',
        name: 'Extensions',
        category: 'Enhancement',
        description: 'Add volume and length with high-quality hair extensions.',
        image: 'https://images.unsplash.com/photo-1620331311520-246422ff83f9?auto=format&fit=crop&q=80&w=800',
      },
      {
        id: 'hairstyles',
        name: 'Special Hairstyles',
        category: 'Styling',
        description: 'Elegant updos and styling for weddings and special events.',
        image: 'https://images.unsplash.com/photo-1516914943479-89db7d9ae7f2?auto=format&fit=crop&q=80&w=800',
      },
      {
        id: 'texture-relaxants',
        name: 'Texture & Hair Relaxants',
        category: 'Treatment',
        description: 'Professional texture management for all hair types.',
        image: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&q=80&w=800',
      },
    ],
    testimonialsData: [
      {
        name: 'Joyce Mujkic',
        review: 'The attention to detail here is unmatched. I left feeling like a new person! Best salon in Atlanta.',
        rating: 5,
      },
      {
        name: 'Alejandra Castillo',
        review: 'Johana is a true artist. My balayage looks incredibly natural and the staff is wonderful.',
        rating: 5,
      },
      {
        name: 'Brayan Marin',
        review: 'Professional service and a great atmosphere. I highly recommend for anyone looking for a premium cut.',
        rating: 5,
      },
    ],
    hoursData: [
      { day: 'Monday', hours: '10am – 7pm' },
      { day: 'Tuesday', hours: '10am – 7pm' },
      { day: 'Wednesday', hours: '10am – 7pm' },
      { day: 'Thursday', hours: '10am – 7pm' },
      { day: 'Friday', hours: '10am – 7pm' },
      { day: 'Saturday', hours: '10am – 7pm' },
      { day: 'Sunday', hours: 'Closed' },
    ]
  },
  es: {
    nav: {
      home: "Inicio",
      about: "Nosotros",
      services: "Servicios",
      gallery: "Galería",
      booking: "Reservas",
      contact: "Contacto",
      bookNow: "Reservar",
      lang: "Idioma"
    },
    hero: {
      welcome: "Bienvenidos al Lujo",
      title1: "Luce",
      title2: "Bella",
      title3: "Siéntete",
      title4: "Segura",
      subtitle: "Experimente el mejor cuidado y peinado del cabello en Atlanta. Nuestros estilistas expertos están aquí para transformar su look y aumentar su confianza.",
      ctaBook: "Reserve su Cita Ahora",
      ctaExplore: "Explorar Servicios",
      scroll: "Deslizar"
    },
    about: {
      title: "Nuestra Historia",
      heading1: "Creando Confianza a Través del",
      heading2: "Cuidado Capilar Artístico",
      p1: "En Johana's Hair Salon, creemos que su cabello es su accesorio definitivo. Fundado en Atlanta, nuestro salón ha sido un faro de lujo y estilo durante más de 15 años.",
      p2: "Nuestro equipo profesional se dedica a brindar servicios de alta calidad utilizando productos premium como L'Oréal y Matrix. No solo cortamos el cabello; seleccionamos experiencias que la hacen sentir empoderada y radiante.",
      stats: {
        clients: "Clientes Felices",
        years: "Años de Experiencia",
        quality: "Servicio de Calidad",
        stylists: "Estilistas Expertos",
        yearsLabel: "Años de Excelencia"
      }
    },
    services: {
      tag: "Servicios Exquisitos",
      title: "Nuestras Especialidades",
      p: "Desde cortes de precisión hasta técnicas de color revolucionarias, nuestro menú está diseñado para satisfacer sus necesidades específicas de cabello.",
      bookNow: "RESERVAR AHORA",
      startsFrom: "Desde"
    },
    booking: {
      tag: "Reservación",
      title1: "Programe Su",
      title2: "Transformación",
      p: "Asegure su lugar en Johana's Hair Salon. Nuestro equipo está listo para brindarle una experiencia de clase mundial.",
      location: "Ubicación",
      successTitle: "¡Cita Solicitada!",
      successP: "Gracias, {name}. Nos pondremos en contacto con usted en breve para confirmar su reserva el {date} a las {time}.",
      form: {
        name: "Su Nombre",
        phone: "Número de Teléfono",
        email: "Correo Electrónico",
        selectService: "Seleccionar Servicio",
        selectTime: "Seleccionar Hora",
        submit: "Confirmar Cita",
        processing: "Procesando...",
        note: "* Nos comunicaremos con usted por teléfono o correo electrónico dentro de las 24 horas para confirmar los detalles finales de su reserva."
      }
    },
    gallery: {
      tag: "Galería de Arte",
      title1: "Revelando",
      title2: "Excelencia",
      loading: "Cargando Galería...",
      style: "Estilo Moderno",
      loc: "Excelencia en Atlanta"
    },
    testimonials: {
      tag: "Palabras Amables",
      title: "Testimonios de Clientes"
    },
    builder: {
      tag: "Herramienta Interactiva",
      title1: "Cree Su",
      title2: "Estilo Único",
      p: "Seleccione sus combinaciones deseadas para obtener un precio estimado para su próxima transformación. Los precios son estimados y pueden variar según la longitud y complejidad del cabello.",
      step1: "Paso 1: Servicio Base",
      step2: "Paso 2: Elija el Color",
      step3: "Paso 3: Añada Tratamiento",
      estimate: "Su Cotización",
      base: "Servicio Base",
      cta: "Reservar Esta Combinación"
    },
    contact: {
      tag: "Póngase en Contacto",
      title: "Contáctenos",
      location: "Nuestra Ubicación",
      address: "Atlanta, Georgia",
      addressSub: "30303 - Distrito Centro",
      hours: "Horario de Atención",
      support: "Soporte",
      form: {
        name: "Nombre Completo",
        email: "Correo Electrónico",
        msg: "Su Mensaje",
        submit: "Enviar Mensaje"
      }
    },
    footer: {
      p: "Excelencia en el cuidado y peinado del cabello desde 2010. Su belleza es nuestro compromiso profesional en Atlanta. Visite Johana's Hair Salon para los mejores resultados.",
      rights: "Todos los derechos reservados. Diseñado para la Excelencia.",
      privacy: "Política de Privacidad",
      terms: "Términos de Servicio"
    },
    popup: {
      tag: "Especial de Bienvenida",
      title: "10% DE DESCUENTO En Su Primera Visita",
      p: "Únase a la familia Johana's y experimente el lujo por menos. Reserve su primera cita hoy y mencione esta oferta.",
      cta: "Reclamar Mi Descuento",
      later: "Quizás Luego"
    },
    whatsapp: {
      message: "Hola, quiero reservar una cita en Johana's Hair Salon",
      tooltip: "¡Chatea con nosotros!"
    },
    builderData: {
      colors: [
        { name: 'Color a un paso', price: 80 },
        { name: 'Color a dos pasos', price: 120 },
        { name: 'Balayage', price: 180 },
        { name: 'Glaseado', price: 60 },
        { name: 'Ninguno', price: 0 },
      ],
      treatments: [
        { name: 'Keratina', price: 200 },
        { name: 'Acondicionador Profundo', price: 40 },
        { name: 'Relajante de Cabello', price: 150 },
        { name: 'Ninguno', price: 0 },
      ]
    },
    servicesData: [
      {
        id: 'haircut-women',
        name: 'Corte de Mujer',
        category: 'Corte',
        description: 'Corte de precisión profesional con o sin peinado.',
        image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800',
      },
      {
        id: 'haircut-men',
        name: 'Corte de Hombre',
        category: 'Corte',
        description: 'Cortes modernos y clásicos para un look nítido y limpio.',
        image: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=800',
      },
      {
        id: 'haircut-children',
        name: 'Corte de Niños',
        category: 'Corte',
        description: 'Cortes de pelo suaves y divertidos para nuestros clientes más jóvenes.',
        image: 'https://images.unsplash.com/photo-1519701548185-ee2913074424?auto=format&fit=crop&q=80&w=800',
      },
      {
        id: 'softening-keratin',
        name: 'Suavizado / Tratamientos de Keratina',
        category: 'Tratamiento',
        description: 'Cabello suave y sin frizz con nuestras opciones de keratina premium.',
        image: 'https://images.unsplash.com/photo-1522337660859-02f6ca25027a?auto=format&fit=crop&q=80&w=800',
      },
      {
        id: 'hair-dye',
        name: 'Tinte de Cabello (Matrix y L\'Oréal)',
        category: 'Color',
        description: 'Coloración experta utilizando marcas de clase mundial para resultados vibrantes.',
        image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&q=80&w=800',
      },
      {
        id: 'balayage',
        name: 'Balayage / Glaseado / Aluminio',
        category: 'Color',
        description: 'Exquisitas mechas pintadas a mano para un look natural y besado por el sol.',
        image: 'https://images.unsplash.com/photo-1492162300535-32bd909ccf7a?auto=format&fit=crop&q=80&w=800',
      },
      {
        id: 'extensions',
        name: 'Extensiones',
        category: 'Realce',
        description: 'Añada volumen y longitud con extensiones de cabello de alta calidad.',
        image: 'https://images.unsplash.com/photo-1620331311520-246422ff83f9?auto=format&fit=crop&q=80&w=800',
      },
      {
        id: 'hairstyles',
        name: 'Peinados Especiales',
        category: 'Peinado',
        description: 'Elegantes recogidos y peinados para bodas y eventos especiales.',
        image: 'https://images.unsplash.com/photo-1516914943479-89db7d9ae7f2?auto=format&fit=crop&q=80&w=800',
      },
      {
        id: 'texture-relaxants',
        name: 'Textura y Relajantes Capilares',
        category: 'Tratamiento',
        description: 'Manejo profesional de la textura para todo tipo de cabello.',
        image: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&q=80&w=800',
      },
    ],
    testimonialsData: [
      {
        name: 'Joyce Mujkic',
        review: 'La atención al detalle aquí es inigualable. ¡Salí sintiéndome como una persona nueva! El mejor salón en Atlanta.',
        rating: 5,
      },
      {
        name: 'Alejandra Castillo',
        review: 'Johana es una verdadera artista. Mi balayage luce increíblemente natural y el personal es maravilloso.',
        rating: 5,
      },
      {
        name: 'Brayan Marin',
        review: 'Servicio profesional y un gran ambiente. Lo recomiendo mucho para cualquiera que busque un corte premium.',
        rating: 5,
      },
    ],
    hoursData: [
      { day: 'Lunes', hours: '10am – 7pm' },
      { day: 'Martes', hours: '10am – 7pm' },
      { day: 'Miércoles', hours: '10am – 7pm' },
      { day: 'Jueves', hours: '10am – 7pm' },
      { day: 'Viernes', hours: '10am – 7pm' },
      { day: 'Sábado', hours: '10am – 7pm' },
      { day: 'Domingo', hours: 'Cerrado' },
    ]
  }
};


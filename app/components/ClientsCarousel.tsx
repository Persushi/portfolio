// @ts-nocheck
"use client";

import { motion, useMotionValue, useAnimation } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useLanguage } from "../contexts/LanguageContext";

export default function ClientsCarousel() {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const controls = useAnimation();
  const x = useMotionValue(0);

  const clients = [
    { name: "Naranja X", logo: "/clients/naranjax.png", smallerSize: true },
    { name: "Personal Pay", logo: "/clients/ppay.png" },
    { name: "Emergencias", logo: "/clients/emergencias.png" },
    { name: "CTrading", logo: "/clients/ctrading.png" },
    { name: "Acceleanation", logo: "/clients/Acceleanation.png" },
    { name: "Replace IT", logo: "/clients/replace.png" },
    { name: "Intermedia IT", logo: "/clients/intermedia.png" },
    { name: "Chubut IT", logo: "/clients/chubut.png" },
    { name: "Avenga Latam", logo: "/clients/avenga.png" },
    { name: "Phorus Group", logo: "/clients/phorus.png" },
    { name: "Sowy Producciones", logo: "/clients/logo1.webp" }
  ];

  // Triplicamos el array para mejor efecto infinito
  const triplicatedClients = [...clients, ...clients, ...clients];

  // Calcular el ancho total de un set de clientes (w-80 = 320px + gap-6 = 24px)
  const itemWidth = 320; // w-80
  const gapWidth = 24; // gap-6
  const singleSetWidth = clients.length * (itemWidth + gapWidth);

  useEffect(() => {
    setMounted(true);
    startAnimation();
  }, []);

  useEffect(() => {
    const unsubscribe = x.on("change", (latest) => {
      // Normalizar la posición cuando se alcanza el límite
      if (latest <= -singleSetWidth * 2) {
        x.set(latest + singleSetWidth);
      } else if (latest >= 0) {
        x.set(latest - singleSetWidth);
      }
    });

    return () => unsubscribe();
  }, [x, singleSetWidth]);

  const startAnimation = () => {
    controls.start({
      x: [-singleSetWidth, -singleSetWidth * 2],
      transition: {
        repeat: Infinity,
        repeatType: "loop",
        duration: 30,
        ease: "linear"
      }
    });
  };

  const handleDragStart = () => {
    setIsDragging(true);
    controls.stop();
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    const currentX = x.get();

    // Normalizar la posición actual dentro del rango del primer set
    let normalizedX = currentX % singleSetWidth;
    if (normalizedX > 0) normalizedX -= singleSetWidth;

    // Asegurar que estamos en el rango del set del medio
    const startPosition = normalizedX - singleSetWidth;

    controls.start({
      x: [startPosition, startPosition - singleSetWidth],
      transition: {
        repeat: Infinity,
        repeatType: "loop",
        duration: 30,
        ease: "linear"
      }
    });
  };

  return (
    <section className="py-16 overflow-hidden border-y border-white/10 select-none">
      <div className="mb-10 text-center">
        <h2 className="text-4xl font-bold text-white mb-4">
          {t.clients?.title || "Clientes & Colaboraciones"}
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-[#5AC8FA] to-[#007AFF] mx-auto rounded-full"></div>
      </div>

      <div className="carousel-container-frame mx-4 sm:mx-8 rounded-[24px] overflow-hidden cursor-grab active:cursor-grabbing" ref={containerRef}>
        <div className="carousel-container-inner py-6">
          <motion.div
            className="flex gap-6 items-center"
            style={{ x }}
            animate={controls}
            drag="x"
            dragConstraints={{ left: -singleSetWidth * 2.5, right: singleSetWidth * 0.5 }}
            dragElastic={0.05}
            dragTransition={{ bounceStiffness: 300, bounceDamping: 30 }}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
          >
            {triplicatedClients.map((client, index) => (
              <motion.div
                key={`${client.name}-${index}`}
                className="flex-shrink-0 select-none"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300, damping: 250 }}
              >
                <div className="relative w-80 h-80 rounded-[20px] p-4 pointer-events-none">
                  <div className={`relative w-full h-full transition-all duration-300 opacity-80 hover:opacity-100 ${client.smallerSize ? 'scale-[0.6]' : ''}`}>
                    <Image
                      src={client.logo}
                      alt={client.name}
                      fill
                      className="object-contain select-none"
                      unoptimized
                      draggable={false}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

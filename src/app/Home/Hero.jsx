"use client"
import React, { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { fadeIn } from "../utils/gsapAnimations"; // adjust path if needed

const Hero = () => {
  const imgRefs = useRef([]);
  const router = useRouter();

  useEffect(() => {
    imgRefs.current.forEach((img, index) => {
      if (img) {
        fadeIn(img, { duration: 1.2, delay: index * 0.3 }); // stagger effect
      }
    });
  }, []);

  const images = [
    { id: 1, src: "https://owr.life/cdn/shop/files/ONE_WHO_RULES-5.jpg?v=1746943577" },
    { id: 2, src: "https://picsum.photos/seed/img1/1920/1080" },
    { id: 3, src: "https://picsum.photos/seed/img2/1920/1080" },
    { id: 4, src: "https://picsum.photos/seed/img3/1920/1080" },
    { id: 5, src: "https://picsum.photos/seed/img4/1920/1080" },
    { id: 6, src: "https://picsum.photos/seed/img5/1920/1080" },
  ];

  const handleClick = (id) => {
    router.push(`/image/${id}`); // navigate to /image/[id]
  };

  return (
    <div className="relative">
      {images.map((img, i) => (
        <img
          key={img.id}
          ref={(el) => (imgRefs.current[i] = el)}
          src={img.src}
          alt={`Hero ${img.id}`}
          onClick={() => handleClick(img.id)}
          className="sticky top-0 w-full h-screen object-cover cursor-pointer"
        />
      ))}
    </div>
  );
};

export default Hero;

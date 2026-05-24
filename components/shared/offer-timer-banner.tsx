/* eslint-disable react-hooks/exhaustive-deps */

"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Flame, Clock3 } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useLocale } from "next-intl";

export default function OfferTimerBanner() {
  const locale = useLocale();

  const [offer, setOffer] = useState({
    title: "MEGA SALE",
    subtitle: "Flat 50% OFF on Ladies Undergarments",
    endDate: "2026-12-31T23:59:59",
    buttonText: "Shop Now",
    buttonLink: "/product/bra-set",
  });

  useEffect(() => {
    const savedOffer = localStorage.getItem("offerBanner");

    if (savedOffer) {
      setOffer(JSON.parse(savedOffer));
    }
  }, []);

  const calculateTimeLeft = () => {
    const difference =
      new Date(offer.endDate).getTime() - new Date().getTime();

    let timeLeft = {
      days: "00",
      hours: "00",
      minutes: "00",
      seconds: "00",
    };

    if (difference > 0) {
      timeLeft = {
        days: String(
          Math.floor(difference / (1000 * 60 * 60 * 24))
        ).padStart(2, "0"),

        hours: String(
          Math.floor((difference / (1000 * 60 * 60)) % 24)
        ).padStart(2, "0"),

        minutes: String(
          Math.floor((difference / 1000 / 60) % 60)
        ).padStart(2, "0"),

        seconds: String(
          Math.floor((difference / 1000) % 60)
        ).padStart(2, "0"),
      };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [offer]);

  const isExpired =
    new Date(offer.endDate).getTime() <= new Date().getTime();

  if (isExpired) {
    return null;
  }

  return (
  <div className="marquee-wrapper overflow-hidden py-3 bg-orange-600">

  <div className="marquee-track flex w-max animate-marquee">

    {/* FIRST COPY */}
    <div className="marquee-content flex items-center gap-12 text-white whitespace-nowrap min-w-max px-6">

      {/* TITLE */}
      <div className="flex items-center gap-3 text-xl font-black">
        <Flame className="w-7 h-7 text-yellow-300 animate-pulse drop-shadow-[0_0_10px_rgba(255,255,0,1)]" />

        <span className="text-white drop-shadow-[0_0_12px_rgba(255,255,255,1)] tracking-wider">
          {offer.title}
        </span>
      </div>

      {/* SUBTITLE */}
      <div className="text-lg font-extrabold tracking-wide text-pink-100 drop-shadow-[0_0_12px_rgba(255,255,255,1)]">
        ✨ {offer.subtitle} ✨
      </div>

      {/* OFFER TEXT */}
      <div className="text-lg font-black uppercase tracking-widest text-green-300 drop-shadow-[0_0_15px_rgba(34,197,94,1)]">
        🔥 WhatsApp Purchase Par Extra 50% OFF 🔥
      </div>

      {/* TIMER */}
      <div className="flex items-center gap-2 bg-black/30 border border-white/20 px-5 py-2 rounded-full backdrop-blur-md shadow-[0_0_20px_rgba(255,255,255,0.3)]">

        <Clock3 className="w-5 h-5 text-yellow-200 animate-spin-slow" />

        <span className="font-black tracking-wider text-yellow-100 text-lg drop-shadow-[0_0_10px_rgba(255,255,0,1)]">
          {timeLeft.days}d :
          {timeLeft.hours}h :
          {timeLeft.minutes}m :
          {timeLeft.seconds}s
        </span>
      </div>

      {/* SHOP BUTTON */}
      <Link
        href={`/${locale}${offer.buttonLink}`}
        className="bg-white text-red-500 px-6 py-2 rounded-full font-black text-lg hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.8)]"
      >
        🛍 {offer.buttonText}
      </Link>

      {/* WHATSAPP BUTTON */}
      <a
        href="https://wa.me/919868005000?text=I%20am%20interested%20in%20the%2050%25%20OFF%20offer%20on%20Ladies%20Undergarments.%20Please%20provide%20more%20details."
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 bg-green-500 hover:bg-green-600 px-6 py-2 rounded-full font-black text-lg transition-all duration-300 shadow-[0_0_20px_rgba(34,197,94,1)]"
      >
        <FaWhatsapp className="w-6 h-6 animate-bounce text-white" />
        WhatsApp Order
      </a>
    </div>

    {/* SECOND COPY FOR SMOOTH LOOP */}
    <div className="marquee-content flex items-center gap-12 text-white whitespace-nowrap min-w-max px-6">

      <div className="flex items-center gap-3 text-xl font-black">
        <Flame className="w-7 h-7 text-yellow-300 animate-pulse" />
        <span>{offer.title}</span>
      </div>

      <div className="text-lg font-extrabold">
        ✨ {offer.subtitle} ✨
      </div>

      <div className="text-lg font-black uppercase text-green-300">
        🔥 WhatsApp Purchase Par Extra 50% OFF 🔥
      </div>

      <div className="flex items-center gap-2 bg-black/30 px-5 py-2 rounded-full">
        <Clock3 className="w-5 h-5 text-yellow-200" />

        <span className="font-black text-lg">
          {timeLeft.days}d :
          {timeLeft.hours}h :
          {timeLeft.minutes}m :
          {timeLeft.seconds}s
        </span>
      </div>
    </div>

  </div>
</div>
  );
}
"use client";

import React, { useState } from "react";
import {
  Percent,
  CalendarDays,
  Type,
  Link as LinkIcon,
  Save,
  ExternalLink,
} from "lucide-react";

export default function OfferBannerAdminPage() {
  const [offerData, setOfferData] = useState({
    title: "MEGA SALE",
    subtitle: "Flat 50% OFF on Ladies Undergarments",
    endDate: "2026-12-31T23:59",
    buttonText: "Shop Now",
    buttonLink: "/product/bra-set",
    bgColor: "from-orange-500 via-pink-500 to-red-500",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setOfferData({
      ...offerData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    localStorage.setItem(
      "offerBanner",
      JSON.stringify(offerData)
    );

    alert("Offer Banner Saved Successfully");
  };

  return (
    <div className="min-h-screen bg-orange-50 p-6">

      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="mb-8">

          <h1 className="text-4xl font-extrabold text-gray-900">
            Offer Banner Management
          </h1>

          <p className="text-gray-600 mt-2">
            Manage homepage running offer banner and countdown timer.
          </p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-3xl shadow-xl border border-orange-100 p-8">

          <div className="grid md:grid-cols-2 gap-6">

            {/* Offer Title */}
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-2 block">
                Offer Title
              </label>

              <div className="relative">
                <Percent className="absolute left-4 top-3.5 text-orange-500 w-5 h-5" />

                <input
                  type="text"
                  name="title"
                  value={offerData.title}
                  onChange={handleChange}
                  placeholder="MEGA SALE"
                  className="w-full border border-orange-200 rounded-2xl pl-12 pr-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>
            </div>

            {/* Offer Subtitle */}
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-2 block">
                Offer Subtitle
              </label>

              <div className="relative">
                <Type className="absolute left-4 top-3.5 text-orange-500 w-5 h-5" />

                <input
                  type="text"
                  name="subtitle"
                  value={offerData.subtitle}
                  onChange={handleChange}
                  placeholder="Flat 50% OFF"
                  className="w-full border border-orange-200 rounded-2xl pl-12 pr-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>
            </div>

            {/* End Date */}
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-2 block">
                Offer End Date
              </label>

              <div className="relative">
                <CalendarDays className="absolute left-4 top-3.5 text-orange-500 w-5 h-5" />

                <input
                  type="datetime-local"
                  name="endDate"
                  value={offerData.endDate}
                  onChange={handleChange}
                  className="w-full border border-orange-200 rounded-2xl pl-12 pr-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>
            </div>

            {/* Button Text */}
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-2 block">
                Button Text
              </label>

              <input
                type="text"
                name="buttonText"
                value={offerData.buttonText}
                onChange={handleChange}
                placeholder="Shop Now"
                className="w-full border border-orange-200 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            {/* Product Link */}
            <div className="md:col-span-2">

              <label className="text-sm font-semibold text-gray-700 mb-2 block">
                Product / Collection Link
              </label>

              <div className="relative">

                <LinkIcon className="absolute left-4 top-3.5 text-orange-500 w-5 h-5" />

                <input
                  type="text"
                  name="buttonLink"
                  value={offerData.buttonLink}
                  onChange={handleChange}
                  placeholder="/product/bra-set"
                  className="w-full border border-orange-200 rounded-2xl pl-12 pr-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>

              <p className="text-xs text-gray-500 mt-2">
                Example:
                /product/bra-set
              </p>

            </div>

          </div>

          {/* Live Preview */}
          <div className="mt-10">

            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Live Preview
            </h2>

            <div
              className={`bg-gradient-to-r ${offerData.bgColor} rounded-3xl text-white p-6 overflow-hidden`}
            >
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

                {/* Left */}
                <div>
                  <h3 className="text-3xl font-bold">
                    {offerData.title}
                  </h3>

                  <p className="mt-2 text-lg">
                    {offerData.subtitle}
                  </p>
                </div>

                {/* Timer */}
                <div className="bg-white/20 px-5 py-3 rounded-2xl font-bold text-lg backdrop-blur-md">
                  Offer Ends On:
                  <br />
                  {offerData.endDate}
                </div>

                {/* Button */}
                <a
                  href={offerData.buttonLink}
                  target="_blank"
                  className="bg-white text-red-500 px-6 py-3 rounded-2xl font-bold hover:bg-orange-100 transition inline-flex items-center justify-center gap-2"
                >
                  {offerData.buttonText}

                  <ExternalLink className="w-5 h-5" />
                </a>

              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="mt-10">

            <button
              onClick={handleSave}
              className="flex items-center gap-3 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-2xl font-bold shadow-lg transition-all duration-300"
            >
              <Save className="w-5 h-5" />

              Save Offer Banner
            </button>

          </div>

        </div>
      </div>
    </div>
  );
}
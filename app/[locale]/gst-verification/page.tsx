"use client";

import React from "react";
import {
  ShieldCheck,
  FileText,
  BadgeCheck,
  Building2,
  MapPin,
  Download,
  Lock,
  User,
  CheckCircle2,
} from "lucide-react";

export default function GSTVerificationPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-orange-100 py-12 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14">

          <div className="flex justify-center mb-6">
            <div className="bg-orange-100 border border-orange-200 p-5 rounded-full shadow-lg">
              <ShieldCheck className="w-14 h-14 text-orange-600" />
            </div>
          </div>

          <h1 className="text-5xl font-extrabold text-gray-900">
            GST Business Verification
          </h1>

          <p className="mt-5 text-lg text-gray-600 max-w-3xl mx-auto">
            AMAIRA FASHION is a legally registered and GST verified Indian business.
            We are committed to secure shopping, genuine products, and trusted customer service.
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-[35px] overflow-hidden shadow-2xl border border-orange-100">

          {/* Banner */}
          <div className="bg-gradient-to-r from-orange-500 via-orange-600 to-orange-500 p-8 text-white">

            <div className="flex flex-col lg:flex-row justify-between gap-8">

              <div className="flex gap-5 items-center">

                <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-md">
                  <BadgeCheck className="w-12 h-12" />
                </div>

                <div>
                  <h2 className="text-3xl md:text-4xl font-bold">
                    GST Verified Seller
                  </h2>

                  <p className="text-orange-100 mt-2 text-lg">
                    Trusted & Registered Indian Fashion Brand
                  </p>
                </div>
              </div>

              <div className="bg-white/10 border border-white/20 rounded-3xl px-6 py-5 backdrop-blur-md">

                <p className="text-orange-100 text-sm">
                  Verification Status
                </p>

                <div className="flex items-center gap-2 mt-2">
                  <CheckCircle2 className="text-green-300 w-6 h-6" />

                  <span className="text-2xl font-bold">
                    ACTIVE
                  </span>
                </div>

                <p className="text-orange-100 mt-2 text-sm">
                  GST Registered Business
                </p>
              </div>

            </div>
          </div>

          {/* Body */}
          <div className="grid lg:grid-cols-2 gap-12 p-8 lg:p-12">

            {/* LEFT SIDE */}
            <div>

              <h3 className="text-3xl font-bold text-gray-900 mb-8">
                Company Information
              </h3>

              <div className="space-y-7">

                {/* Business Name */}
                <div className="flex gap-5">

                  <div className="bg-orange-100 p-4 rounded-2xl h-fit">
                    <Building2 className="text-orange-600 w-7 h-7" />
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">
                      Trade Name
                    </p>

                    <h4 className="text-xl font-bold text-gray-800">
                      AMAIRA FASHION
                    </h4>
                  </div>
                </div>

                {/* Legal Name */}
                <div className="flex gap-5">

                  <div className="bg-orange-100 p-4 rounded-2xl h-fit">
                    <User className="text-orange-600 w-7 h-7" />
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">
                      Legal Owner Name
                    </p>

                    <h4 className="text-xl font-bold text-gray-800">
                      SHABANA PARVEEN
                    </h4>
                  </div>
                </div>

                {/* GST Number */}
                <div className="flex gap-5">

                  <div className="bg-orange-100 p-4 rounded-2xl h-fit">
                    <FileText className="text-orange-600 w-7 h-7" />
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">
                      GST Identification Number
                    </p>

                    <h4 className="text-xl font-bold tracking-wider text-gray-800">
                      07GJLPP6465E1ZP
                    </h4>
                  </div>
                </div>

                {/* Business Type */}
                <div className="flex gap-5">

                  <div className="bg-orange-100 p-4 rounded-2xl h-fit">
                    <ShieldCheck className="text-orange-600 w-7 h-7" />
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">
                      Business Type
                    </p>

                    <h4 className="text-xl font-bold text-gray-800">
                      Proprietorship
                    </h4>
                  </div>
                </div>

                {/* Address */}
                <div className="flex gap-5">

                  <div className="bg-orange-100 p-4 rounded-2xl h-fit">
                    <MapPin className="text-orange-600 w-7 h-7" />
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">
                      Registered Business Address
                    </p>

                    <h4 className="text-lg font-semibold text-gray-800 leading-relaxed">
                      F/F, Building No. 4, Police Station Type-3, <br />
                      Near Fire Station, Madhu Vihar IP Extension, <br />
                      East Delhi, Delhi - 110092
                    </h4>
                  </div>
                </div>

              </div>

              {/* TRUST BOX */}
              <div className="mt-12 bg-orange-50 border border-orange-100 rounded-[30px] p-7">

                <h4 className="text-2xl font-bold text-gray-900 mb-6">
                  Why Customers Trust AMAIRA FASHION
                </h4>

                <div className="space-y-5">

                  <div className="flex items-center gap-4">
                    <BadgeCheck className="text-green-600 w-7 h-7" />

                    <span className="text-gray-700 font-semibold text-lg">
                      Genuine & Quality Fashion Products
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <Lock className="text-green-600 w-7 h-7" />

                    <span className="text-gray-700 font-semibold text-lg">
                      Secure Payments & Customer Protection
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <ShieldCheck className="text-green-600 w-7 h-7" />

                    <span className="text-gray-700 font-semibold text-lg">
                      Government GST Registered Seller
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <CheckCircle2 className="text-green-600 w-7 h-7" />

                    <span className="text-gray-700 font-semibold text-lg">
                      Trusted Indian Business Identity
                    </span>
                  </div>

                </div>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div>

              <div className="flex items-center justify-between mb-7">

                <h3 className="text-3xl font-bold text-gray-900">
                  GST Certificate
                </h3>

                <div className="bg-green-100 text-green-700 px-5 py-2 rounded-full text-sm font-bold">
                  VERIFIED
                </div>
              </div>

              {/* PDF VIEWER */}
              <div className="relative overflow-hidden rounded-[35px] border-2 border-dashed border-orange-200 bg-orange-50 p-4 shadow-inner">

                {/* WATERMARK */}
                <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">

                  <p className="text-5xl md:text-7xl font-black text-gray-300 opacity-20 rotate-[-25deg] select-none">
                    AMAIRA FASHION
                  </p>
                </div>

                {/* PDF */}
                <iframe
                  src="/gst-certificate.pdf"
                  className="w-full h-[750px] rounded-3xl bg-white relative z-0"
                />
              </div>

              {/* BUTTONS */}
              <div className="mt-7 grid sm:grid-cols-2 gap-5">

                <a
                  href="/gst-certificate.pdf"
                  target="_blank"
                  className="flex items-center justify-center gap-3 bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-orange-300 transition-all duration-300"
                >
                  <FileText className="w-6 h-6" />

                  View Certificate
                </a>

                <a
                  href="/gst-certificate.pdf"
                  download
                  className="flex items-center justify-center gap-3 border border-orange-300 text-orange-600 hover:bg-orange-50 py-4 rounded-2xl font-bold text-lg transition-all duration-300"
                >
                  <Download className="w-6 h-6" />

                  Download PDF
                </a>
              </div>

              {/* SECURITY NOTE */}
              <div className="mt-7 bg-gray-50 border border-gray-200 rounded-2xl p-5">

                <p className="text-sm text-gray-600 leading-relaxed">
                  This GST certificate is displayed only for business verification
                  and customer trust purposes. Any unauthorized misuse,
                  reproduction, or fraudulent activity using this document is
                  strictly prohibited under applicable Indian laws.
                </p>
              </div>

            </div>

          </div>
        </div>

        {/* FOOTER */}
        <div className="mt-12 text-center">

          <p className="text-gray-500 text-sm">
            © 2026 AMAIRA FASHION — Trusted GST Registered Indian Fashion Brand
          </p>
        </div>

      </div>
    </div>
  );
}
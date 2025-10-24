import React from 'react';
import { Button, Card, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';

export default function PropheticAcademy() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-100 text-gray-900">
      <header className="flex flex-col items-center py-10 text-center">
        <motion.img
          src="/logo.jpg"
          alt="Prophetic Academy International Logo"
          className="w-32 h-32 mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        />
        <h1 className="text-4xl font-bold mb-2">Prophetic Academy International</h1>
        <p className="text-lg italic text-gray-600">Raising a New Generation of Prophetic Voices</p>
      </header>

      <section className="max-w-4xl mx-auto px-4 py-10">
        <Card className="shadow-lg rounded-2xl p-6">
          <CardContent>
            <h2 className="text-2xl font-semibold mb-4 text-center">About the Academy</h2>
            <p className="text-gray-700 leading-relaxed">
              Prophetic Academy International is an online training school dedicated to helping children, teens, and adults
              discover and activate their prophetic gifts. Our vision is to raise a generation that can hear God clearly,
              walk in divine direction, and impact their world with love and truth. All sessions are conducted via Google Meet
              with interactive lessons, prophetic games, mentorship, and activations.
            </p>
          </CardContent>
        </Card>
      </section>

      <section className="bg-white py-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 px-4">
          <Card className="rounded-2xl shadow-md">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-2">Children & Teens Prophetic School (Ages 6–18)</h3>
              <p className="text-gray-700 mb-4">Learn to hear God's voice, understand dreams, and play prophetic games.</p>
              <ul className="list-disc list-inside text-gray-600 mb-4">
                <li>6-week online course</li>
                <li>Hosted on Google Meet</li>
                <li>Fee: <strong>$60 USD</strong></li>
              </ul>
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                Register Interest
              </Button>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-md">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-2">Adults & Young Adults Prophetic Mentorship (19+)</h3>
              <p className="text-gray-700 mb-4">Activate and grow your prophetic gifts through practical mentorship and training.</p>
              <ul className="list-disc list-inside text-gray-600 mb-4">
                <li>8-week online course</li>
                <li>Hosted on Google Meet</li>
                <li>Fee: <strong>$90 USD</strong></li>
              </ul>
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                Register Interest
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="bg-gray-50 py-12 text-center px-4">
        <h2 className="text-2xl font-semibold mb-4">How to Register</h2>
        <p className="text-gray-700 mb-3">
          To enroll in any of our prophetic courses, kindly send us an email or a WhatsApp message with your
          <strong> full name, age group, country,</strong> and <strong>course of interest</strong>.
        </p>
        <p className="text-gray-700 mb-4">
          After your registration request, our team will respond with <strong>payment details</strong> and your
          class schedule.
        </p>
        <div className="mt-6">
          <p className="text-gray-800 font-medium">📧 Email: propheticacademyinti@gmail.com</p>
          <p className="text-gray-800 font-medium">📱 WhatsApp: +233-535-856739</p>
        </div>
      </section>

      <footer className="bg-gray-800 text-white text-center py-6">
        <p className="text-sm">© {new Date().getFullYear()} Prophetic Academy International. All rights reserved.</p>
      </footer>
    </div>
  );
}

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function BloomRoomWebsite() {
  return (
    <div className="min-h-screen bg-white text-black p-6">
      {/* Header */}
      <header className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-bold">Bloom Room Events</h1>
        <Button>Contact Us</Button>
      </header>

      {/* Hero Section */}
      <section className="text-center mb-16">
        <h2 className="text-5xl font-bold mb-4">
          Where Your Vision Comes to Life
        </h2>
        <p className="text-lg mb-6">
          Luxury event planning and decor for unforgettable experiences.
        </p>
        <Button>Book Your Event</Button>
      </section>

      {/* Services */}
      <section className="grid md:grid-cols-3 gap-6 mb-16">
        {[
          "Full Event Planning",
          "Event Decor & Styling",
          "Venue Setup & Coordination",
        ].map((service, index) => (
          <Card key={index} className="rounded-2xl shadow">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-2">{service}</h3>
              <p>
                We deliver excellence and attention to detail for every event.
              </p>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* About */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-4">About Us</h2>
        <p>
          At Bloom Room Events, we pride ourselves on excellence and customer
          satisfaction. From intimate gatherings to grand celebrations, we bring
          your ideas to life with precision and creativity.
        </p>
      </section>

      {/* Call to Action */}
      <section className="text-center mb-16">
        <h2 className="text-3xl font-bold mb-4">
          Ready to Plan Your Next Event?
        </h2>
        <Button>Get Started</Button>
      </section>

      {/* Footer */}
      <footer className="text-center text-sm border-t pt-6">
        <p>© {new Date().getFullYear()} Bloom Room Events</p>
        <p>Contact: 214-400-2194</p>
      </footer>
    </div>
  );
}

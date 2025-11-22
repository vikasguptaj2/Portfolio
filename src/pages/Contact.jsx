import React, { useState } from "react";
import emailjs from "emailjs-com";

import mail from "../assets/mail.svg";
import map from "../assets/map-pin.svg";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

import {
  Card,
  CardDescription,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const Contact = () => {
  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        "service_b83my8m",      // ← replace
        "template_e7zlchf",     // ← replace
        e.target,
        "zFghPCjdWCjpEG_TT"       // ← replace
      )
      .then(() => {
        alert("Message sent successfully!");
        setLoading(false);
        e.target.reset();
      })
      .catch(() => {
        alert("Failed to send message. Try again.");
        setLoading(false);
      });
  };

  return (
    <div className="px-4 md:px-12 lg:px-32 py-10 bg-gradient-to-b from-gray-100 via-white to-gray-200 text-gray-900">

      <h1 className="text-center font-bold text-3xl font-sans mb-10">
        Contact Me
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

        {/* LEFT SIDE */}
        <div className="space-y-8">

          {/* Address */}
          <div className="flex items-start gap-4">
            <img src={map} alt="map icon" className="w-6 h-6 mt-1" />
            <div>
              <h3 className="text-xl font-bold">Address</h3>
              <p className="text-lg font-medium text-gray-700">
                Rupnagar, Punjab, 144533
              </p>
            </div>
          </div>

          {/* Email + Social Icons */}
          <div className="flex items-start gap-4">
            <img src={mail} alt="mail icon" className="w-6 h-6 mt-1" />
            <div>
              <h3 className="text-xl font-bold">Email</h3>
              <p className="text-lg font-medium text-gray-700">
                vikasguptaj22019@gmail.com
              </p>

              <div className="flex flex-row gap-6 text-gray-700 text-3xl mt-4">
                <a
                  href="https://www.linkedin.com/in/vikas-gupta28"
                  target="_blank"
                  className="hover:text-blue-600 transition"
                >
                  <FaLinkedin />
                </a>
                <a
                  href="https://github.com/vikasguptaj2"
                  target="_blank"
                  className="hover:text-gray-900 transition"
                >
                  <FaGithub />
                </a>
                <a
                  href="mailto:vikasguptaj22019@gmail.com"
                  className="hover:text-red-600 transition"
                >
                  <MdEmail />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE — CONTACT FORM */}
        <Card className="shadow-md rounded-xl">
          <form onSubmit={sendEmail}>
            <CardHeader>
              <CardTitle className="text-2xl font-bold">
                <Button>Get In Touch</Button>
              </CardTitle>
              <CardDescription className="text-gray-600">
                I'm always open to discussing new projects or opportunities. Feel free to reach out.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">

              <Input name="name" type="text" placeholder="Enter your name" required />

              <Input name="email" type="email" placeholder="Enter your email" required />

              <Input name="subject" type="text" placeholder="Your Subject" required />

              

              <Textarea
                name="message"
                placeholder="Feel free to ask anything..."
                className="h-32 resize-none"
                required
              />

              <Button
                type="submit"
                className="w-full text-lg py-3"
                disabled={loading}
              >
                {loading ? "Sending..." : "Send Message"}
              </Button>

            </CardContent>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default Contact;

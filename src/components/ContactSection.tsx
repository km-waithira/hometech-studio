
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";

export default function ContactSection() {
  return (
    <Reveal>
      <section
        id="contact"
        className="bg-[#221d1a] text-white py-24 md:py-32 px-6"
      >
        <div
          className="
            max-w-7xl
            mx-auto
            grid
            grid-cols-1
            md:grid-cols-2
            gap-16
            md:gap-24
          "
        >
          {/* LEFT */}
          <div>
            <p className="uppercase tracking-[4px] text-[#d6a27d] text-sm mb-4">
              Contact
            </p>

            <h2
              className="
                text-4xl
                md:text-6xl
                font-bold
                leading-tight
                tracking-tight
                mb-8
              "
            >
              Start Your Project Today
            </h2>

            <p className="text-gray-300 leading-relaxed mb-14 text-lg">
              Ready to build something extraordinary? Contact our team for
              premium architecture, construction, and interior solutions.
            </p>

            <div className="space-y-10">
              {/* ADDRESS */}
              <div>
                <h3 className="text-lg font-semibold text-[#d6a27d] mb-2">
                  Office Address
                </h3>

                <p className="text-gray-300 leading-relaxed">
                  Nairobi, Kenya
                </p>
                <p className="text-gray-300 leading-relaxed">
                  00100 - Westlands
                </p>
              </div>

              {/* PHONE */}
              <div>
                <h3 className="text-lg font-semibold text-[#d6a27d] mb-2">
                  Phone Number
                </h3>

                <a
                  href="tel:+918692128757"
                  className="text-gray-300 hover:text-white transition"
                >
                  Kelvin: +254 792546773
                </a>
                <br></br>
                <a
                  href="tel:+918692128757"
                  className="text-gray-300 hover:text-white transition"
                >
                  Mathu: +254 792546773
                </a>
                <br></br>
                <a
                  href="tel:+918692128757"
                  className="text-gray-300 hover:text-white transition"
                >
                  Waithira: +254 792546773
                </a>
              </div>

              {/* EMAIL */}
              <div>
                <h3 className="text-lg font-semibold text-[#d6a27d] mb-2">
                  Email Address
                </h3>

                <a
                  href="mailto:contact@hometechstudio.com"
                  className="text-gray-300 hover:text-white transition"
                >
                  mathukelvin7@gmail.com
                </a>
              </div>

              {/* MAP */}
              <div className="pt-2">
                <a
                  href="https://maps.app.goo.gl/pUdYGmeCTA3BZxaA6"
                  target="_blank"
                  className="
                    inline-flex
                    items-center
                    gap-3
                    border
                    border-[#4b433e]
                    hover:bg-white
                    hover:text-black
                    transition-all
                    duration-300
                    px-6
                    py-4
                    rounded-full
                  "
                >
                  Open office location in maps
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <ContactForm />
        </div>
      </section>
    </Reveal>
  );
}

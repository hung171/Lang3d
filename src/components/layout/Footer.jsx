import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaTiktok,
  FaPhoneAlt,
  FaEnvelope,
  FaPaperPlane,
} from "react-icons/fa";

function Footer() {
  return (
    <footer id="contact" className="relative overflow-hidden bg-black">

      {/* Background Glow */}

      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-0 h-full w-full bg-[radial-gradient(circle_at_left,#0B2545_0%,transparent_40%)] opacity-40" />

        <div className="absolute bottom-0 right-0 h-full w-full bg-[radial-gradient(circle_at_right,#F2994A15_0%,transparent_40%)]" />
      </div>

      <div className="relative max-w-[1450px] mx-auto px-6">

        {/* CTA Section */}

        <div
          className="
            border-t
            border-white/10
            py-16
            grid
            lg:grid-cols-2
            gap-10
            items-center
          "
        >

          {/* Left */}

          <div>

            <span className="text-[#F2994A] uppercase text-sm tracking-[3px] font-semibold">
              Liên hệ hợp tác
            </span>

            <h2 className="mt-4 text-4xl lg:text-6xl font-bold text-white leading-tight">
              Bạn có ý tưởng?
            </h2>

            <h3 className="mt-2 text-4xl lg:text-6xl font-bold text-[#F2994A] leading-tight">
              Chúng tôi biến nó thành hiện thực!
            </h3>

            <p className="mt-6 text-lg text-gray-400 max-w-xl leading-relaxed">
              Hãy để Lang3D đồng hành cùng bạn tạo ra những sản phẩm
              sáng tạo, độc đáo và mang dấu ấn riêng.
            </p>

          </div>

          {/* Right */}

          <div className="grid md:grid-cols-3 gap-5">

            {/* Contact */}

            <div
              className="
                rounded-[24px]
                border
                border-[#F2994A]
                bg-[#F2994A]
                text-white
                p-8
                min-h-[160px]
                flex
                flex-col
                justify-center
              "
            >
              <FaPaperPlane size={28} />

              <h4 className="mt-5 text-2xl font-semibold">
                Liên hệ ngay
              </h4>

              <p className="mt-2 text-white/90">
                Tư vấn & Báo giá
              </p>

            </div>

            {/* Phone */}

            <div
              className="
                rounded-[24px]
                border
                border-white/10
                bg-white/[0.03]
                backdrop-blur-md
                p-8
                min-h-[160px]
                flex
                flex-col
                justify-center
              "
            >
              <FaPhoneAlt
                size={26}
                className="text-white"
              />

              <h4 className="mt-5 text-2xl font-semibold text-white">
                Gọi cho chúng tôi
              </h4>

              <p className="mt-2 text-gray-400">
                0333 123 456
              </p>

            </div>

            {/* Email */}

            <div
              className="
                rounded-[24px]
                border
                border-white/10
                bg-white/[0.03]
                backdrop-blur-md
                p-8
                min-h-[160px]
                flex
                flex-col
                justify-center
              "
            >
              <FaEnvelope
                size={26}
                className="text-white"
              />

              <h4 className="mt-5 text-2xl font-semibold text-white">
                Email
              </h4>

              <p className="mt-2 text-gray-400">
                hello@lang3d.vn
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* Bottom Footer */}

      <div className="border-t border-white/10">

        <div
          className="
            max-w-[1450px]
            mx-auto
            px-6
            py-8
            flex
            flex-col
            md:flex-row
            items-center
            justify-between
            gap-6
          "
        >

          {/* Logo */}

          <div className="flex items-center gap-3">

            <span className="text-3xl font-bold text-white">
              Lang
              <span className="text-[#F2994A]">
                3D
              </span>
            </span>

          </div>

          {/* Copyright */}

          <p className="text-gray-500 text-sm">
            © 2026 Lang3D. All rights reserved.
          </p>

          {/* Social */}

          <div className="flex items-center gap-4">

            <a
              href="#"
              className="
                w-11
                h-11
                rounded-full
                border
                border-white/10
                flex
                items-center
                justify-center
                text-white
                hover:border-[#F2994A]
                hover:text-[#F2994A]
                transition
              "
            >
              <FaFacebookF />
            </a>

            <a
              href="#"
              className="
                w-11
                h-11
                rounded-full
                border
                border-white/10
                flex
                items-center
                justify-center
                text-white
                hover:border-[#F2994A]
                hover:text-[#F2994A]
                transition
              "
            >
              <FaTiktok />
            </a>

            <a
              href="#"
              className="
                w-11
                h-11
                rounded-full
                border
                border-white/10
                flex
                items-center
                justify-center
                text-white
                hover:border-[#F2994A]
                hover:text-[#F2994A]
                transition
              "
            >
              <FaYoutube />
            </a>

            <a
              href="#"
              className="
                w-11
                h-11
                rounded-full
                border
                border-white/10
                flex
                items-center
                justify-center
                text-white
                hover:border-[#F2994A]
                hover:text-[#F2994A]
                transition
              "
            >
              <FaInstagram />
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
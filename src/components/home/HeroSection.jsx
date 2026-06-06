import {
  FaPlayCircle,
  FaArrowRight,
} from "react-icons/fa";

import {
  FiAward,
  FiBox,
  FiTruck,
} from "react-icons/fi";

import heroBg from "../../assets/hero4.png";

function HeroSection() {
  return (
    <section
      id="hero"
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-cover
        bg-center
      "
      style={{
        backgroundImage: `url(${heroBg})`,
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#020812]/85 via-[#020812]/55 to-transparent" />

      <div
        className="
          relative
          z-10
          min-h-screen
          max-w-[1440px]
          mx-auto
          px-6
          md:px-10
          lg:px-16
          flex
          items-center
          pt-[120px]
          pb-[60px]
        "
      >
        <div
          className="
            max-w-full
            md:max-w-[700px]
            lg:max-w-[820px]
          "
        >
          {/* Badge */}
          <div
            data-aos="fade-down"
            data-aos-delay="100"
            className="
              inline-flex
              items-center
              px-4
              md:px-6
              py-2
              rounded-full
              bg-white/5
              backdrop-blur-md
              border
              border-white/10
              text-[#F2994A]
              text-xs
              md:text-sm
              font-semibold
              tracking-wide
              mb-8
            "
          >
            IN 3D • THIẾT KẾ • SÁNG TẠO
          </div>

          {/* Title */}
          <h1
            data-aos="fade-right"
            data-aos-delay="200"
            className="
              font-sora
              font-extrabold
              leading-[0.9]
              tracking-[-0.05em]
            "
          >
            <span
              className="
                text-white
                text-[64px]
                sm:text-[82px]
                md:text-[96px]
                lg:text-[120px]
              "
            >
              Lang
            </span>

            <span
              className="
                text-[#F2994A]
                text-[64px]
                sm:text-[82px]
                md:text-[96px]
                lg:text-[120px]
                drop-shadow-[0_0_25px_rgba(242,153,74,0.45)]
              "
            >
              3D
            </span>
          </h1>

          {/* Content */}
          <div className="mt-6">
            {/* Subtitle */}
            <h2
              data-aos="fade-right"
              data-aos-delay="350"
              className="
                font-sora
                text-white
                font-bold
                leading-tight
                text-[34px]
                sm:text-[42px]
                md:text-[48px]
                lg:text-[58px]
              "
            >
              Ý tưởng thành hiện thực.
            </h2>

            {/* Line */}
            <div
              data-aos="fade-right"
              data-aos-delay="450"
              className="w-20 md:w-24 h-[4px] bg-[#F2994A] rounded-full mt-7"
            />

            {/* Description */}
            <p
              data-aos="fade-right"
              data-aos-delay="500"
              className="
                mt-8
                max-w-[720px]
                text-white/70
                leading-relaxed
                text-base
                sm:text-lg
                lg:text-[22px]
              "
            >
              Thiết kế và sản xuất các sản phẩm sáng tạo
              bằng công nghệ in 3D hiện đại.
            </p>

            {/* Buttons */}
            <div
              data-aos="fade-up"
              data-aos-delay="650"
              className="
                flex
                flex-col
                sm:flex-row
                gap-4
                mt-8
              "
            >
              <button
                className="
                  px-8
                  py-4
                  rounded-2xl
                  bg-[#F2994A]
                  text-white
                  font-semibold
                  flex
                  items-center
                  justify-center
                  gap-3
                  hover:bg-[#e6862e]
                  hover:scale-105
                  transition-all
                  duration-300
                "
              >
                Xem sản phẩm
                <FaArrowRight />
              </button>

              <button
                className="
                  px-8
                  py-4
                  rounded-2xl
                  border
                  border-white/20
                  text-white
                  flex
                  items-center
                  justify-center
                  gap-3
                  hover:bg-white/10
                  hover:scale-105
                  transition-all
                  duration-300
                "
              >
                <FaPlayCircle />
                Xem video
              </button>
            </div>

            {/* Features */}
            <div
              data-aos="fade-up"
              data-aos-delay="800"
              className="
                grid
                grid-cols-1
                sm:grid-cols-2
                lg:grid-cols-3
                gap-6
                lg:gap-10
                mt-12
              "
            >
              <div
                className="
                  flex
                  items-start
                  gap-3
                  transition-all
                  duration-300
                  hover:-translate-y-1
                "
              >
                <div className="w-11 h-11 rounded-full bg-[#F2994A]/15 flex items-center justify-center text-[#F2994A]">
                  <FiAward size={18} />
                </div>

                <div>
                  <h4 className="text-white font-semibold">
                    Thiết kế sáng tạo
                  </h4>

                  <p className="text-sm text-white/60">
                    Độc đáo & ấn tượng
                  </p>
                </div>
              </div>

              <div
                className="
                  flex
                  items-start
                  gap-3
                  transition-all
                  duration-300
                  hover:-translate-y-1
                "
              >
                <div className="w-11 h-11 rounded-full bg-[#F2994A]/15 flex items-center justify-center text-[#F2994A]">
                  <FiBox size={18} />
                </div>

                <div>
                  <h4 className="text-white font-semibold">
                    In 3D chất lượng
                  </h4>

                  <p className="text-sm text-white/60">
                    Chi tiết & bền đẹp
                  </p>
                </div>
              </div>

              <div
                className="
                  flex
                  items-start
                  gap-3
                  transition-all
                  duration-300
                  hover:-translate-y-1
                "
              >
                <div className="w-11 h-11 rounded-full bg-[#F2994A]/15 flex items-center justify-center text-[#F2994A]">
                  <FiTruck size={18} />
                </div>

                <div>
                  <h4 className="text-white font-semibold">
                    Giao hàng toàn quốc
                  </h4>

                  <p className="text-sm text-white/60">
                    Nhanh chóng & uy tín
                  </p>
                </div>
              </div>
            </div>

            {/* Scroll Indicator */}
            <div
              data-aos="fade-up"
              data-aos-delay="1000"
              className="
                hidden
                lg:flex
                mt-10
                items-center
                gap-3
                text-white/50
              "
            >
              <div className="w-7 h-10 rounded-full border border-white/20 flex justify-center">
                <div className="w-1 h-2 rounded-full bg-white/50 mt-2 animate-bounce" />
              </div>

              <span className="text-sm">
                Cuộn xuống để khám phá
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
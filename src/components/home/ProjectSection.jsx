import {
  FaArrowLeft,
  FaArrowRight,
} from "react-icons/fa";

import {
  Swiper,
  SwiperSlide,
} from "swiper/react";

import {
  Navigation,
  Pagination,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { projects } from "../../data/projects";
import productBg from "../../assets/hero6.png";

function ProjectSection() {
  return (
    <section id="projects" className="relative min-h-screen overflow-hidden bg-black py-16">

      {/* Background */}

<img
  src={productBg}
  alt=""
  className="
    absolute
    inset-0
    w-full
    h-full
    object-cover
    opacity-[0.7]
    blur-sm
  "
/>

{/* Overlay */}

<div className="absolute inset-0">

  <div
    className="
      absolute
      left-0
      top-0
      h-full
      w-full
      bg-[radial-gradient(circle_at_left,#0B2545_0%,transparent_45%)]
      opacity-70
    "
  />

  <div
    className="
      absolute
      right-0
      top-0
      h-full
      w-full
      bg-[radial-gradient(circle_at_right,#F2994A15_0%,transparent_45%)]
    "
  />

</div>

      <div className="relative max-w-[1450px] mx-auto px-6">

        {/* Header */}

        <div className="text-center max-w-5xl mx-auto">

          <span className="text-[#F2994A] uppercase tracking-[4px] font-semibold">
            Dự án đã thực hiện
          </span>

          <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-white">
            Những sản phẩm chúng tôi đã tạo ra
          </h2>

          <p className="mt-4 text-lg text-gray-400 max-w-5xl mx-auto">
            Mỗi sản phẩm là một câu chuyện, mỗi dự án là một lần chúng tôi
            biến ý tưởng thành hiện thực.
          </p>

          <div className="mt-6 flex items-center justify-center gap-2">
            <div className="w-10 h-[3px] bg-[#F2994A]" />
            <div className="w-2 h-2 rounded-full bg-[#F2994A]" />
          </div>

        </div>

        {/* Slider */}

        <div className="relative mt-14">

          <Swiper
            modules={[Navigation, Pagination]}
            navigation={{
              prevEl: ".project-prev",
              nextEl: ".project-next",
            }}
            pagination={{
              clickable: true,
            }}
            spaceBetween={18}
            slidesPerView={1}
            breakpoints={{
              640: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 4,
              },
              1400: {
                slidesPerView: 5,
              },
            }}
            className="pb-12"
          >
            {projects.map((project) => (
              <SwiperSlide key={project.id}>
                <div
                  className="
                    group
                    overflow-hidden
                    rounded-[24px]
                    border
                    border-white/10
                    bg-white/[0.03]
                    backdrop-blur-md
                    transition-all
                    duration-500
                    hover:border-[#F2994A]
                  "
                >

                  {/* Image */}

                  <div className="relative overflow-hidden">

                    <img
                      src={project.image}
                      alt={project.title}
                      className="
                        h-[210px]
                        w-full
                        object-cover
                        transition-transform
                        duration-700
                        group-hover:scale-110
                      "
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />

                  </div>

                  {/* Content */}

                  <div className="flex items-center justify-between p-4">

                    <div>

                      <h3 className="text-white text-lg font-semibold">
                        {project.title}
                      </h3>

                      <span
                        className="
                          inline-flex
                          mt-2
                          rounded-full
                          bg-[#F2994A20]
                          px-3
                          py-1
                          text-xs
                          text-[#F2994A]
                        "
                      >
                        {project.category}
                      </span>

                    </div>

                    <button
                      className="
                        w-10
                        h-10
                        rounded-full
                        border
                        border-white/20
                        flex
                        items-center
                        justify-center
                        text-white
                        transition
                        hover:border-[#F2994A]
                        hover:text-[#F2994A]
                      "
                    >
                      <FaArrowRight size={12} />
                    </button>

                  </div>

                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Prev */}

          <button
            className="
              project-prev
              absolute
              left-[-55px]
              top-[42%]
              -translate-y-1/2
              z-20
              w-12
              h-12
              rounded-full
              border
              border-white/15
              bg-black/70
              text-white
              backdrop-blur-md
              flex
              items-center
              justify-center
              transition
              hover:border-[#F2994A]
              hover:text-[#F2994A]
            "
          >
            <FaArrowLeft />
          </button>

          {/* Next */}

          <button
            className="
              project-next
              absolute
              right-[-55px]
              top-[42%]
              -translate-y-1/2
              z-20
              w-12
              h-12
              rounded-full
              border
              border-white/15
              bg-black/70
              text-white
              backdrop-blur-md
              flex
              items-center
              justify-center
              transition
              hover:border-[#F2994A]
              hover:text-[#F2994A]
            "
          >
            <FaArrowRight />
          </button>

        </div>

        {/* Button */}

        <div className="mt-16 flex justify-center">

          <button
            className="
              flex
              items-center
              gap-3
              rounded-2xl
              border
              border-[#F2994A]
              px-8
              py-4
              font-semibold
              text-[#F2994A]
              transition-all
              duration-300
              hover:bg-[#F2994A]
              hover:text-black
            "
          >
            Xem tất cả dự án
            <FaArrowRight />
          </button>

        </div>

      </div>

    </section>
  );
}

export default ProjectSection;
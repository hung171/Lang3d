import {
  FaArrowLeft,
  FaArrowRight,
  FaPlus,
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

import products from "../../data/products";
import productBg from "../../assets/hero5.png";


function ProductSection() {
  return (
    <section id="products" className="relative min-h-screen py-20 overflow-hidden bg-black">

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

      <div className="relative max-w-[1350px] mx-auto px-6">

        {/* Header */}

        <div className="text-center mb-8">

          <span className="text-[#F2994A] text-sm font-semibold uppercase tracking-[5px]">
            Sản phẩm
          </span>

          <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-white">
            Sản phẩm nổi bật
          </h2>

          <p className="mt-4 text-gray-400 text-lg">
            Những sản phẩm được yêu thích nhất tại Lang3D
          </p>

          <div className="mt-6 flex items-center justify-center gap-2">
            <div className="w-10 h-[3px] bg-[#F2994A]" />
            <div className="w-2 h-2 rounded-full bg-[#F2994A]" />
          </div>

        </div>

        {/* Slider */}

        <div className="relative">

          <Swiper
            modules={[Navigation, Pagination]}
            navigation={{
              prevEl: ".product-prev",
              nextEl: ".product-next",
            }}
            pagination={{
              clickable: true,
            }}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              640: {
                slidesPerView: 2,
              },
              768: {
                slidesPerView: 3,
              },
              1024: {
                slidesPerView: 4,
              },
              1400: {
                slidesPerView: 5,
              },
            }}
            className="pb-14"
          >
            {products.map((product) => (
              <SwiperSlide key={product.id}>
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
                    hover:-translate-y-2
                  "
                >
                  {/* Image */}

                  <div className="overflow-hidden">

                    <img
                      src={product.image}
                      alt={product.name}
                      className="
                        w-full
                        h-[220px]
                        object-cover
                        transition-transform
                        duration-700
                        group-hover:scale-105
                      "
                    />

                  </div>

                  {/* Content */}

                  <div className="p-5">

                    <h3 className="text-white text-xl font-bold leading-snug min-h-[56px]">
                      {product.name}
                    </h3>

                    {/* Rating */}

                    <div className="flex items-center gap-1 mt-3">

                      <span className="text-[#F2994A] text-sm">
                        ★★★★★
                      </span>

                      <span className="text-gray-400 text-sm ml-1">
                        ({product.review || 100})
                      </span>

                    </div>

                    {/* Price */}

                    <div className="mt-5 flex items-center justify-between">

                      <p className="text-[#F2994A] text-3xl font-bold">
                        {typeof product.price === "number"
                          ? `${product.price.toLocaleString("vi-VN")}đ`
                          : product.price}
                      </p>

                      <button
                        className="
                          w-11
                          h-11
                          rounded-full
                          bg-white/10
                          text-white
                          flex
                          items-center
                          justify-center
                          transition
                          hover:bg-[#F2994A]
                        "
                      >
                        <FaPlus />
                      </button>

                    </div>

                  </div>

                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Prev */}

          <button
            className="
              product-prev
              absolute
              left-[-70px]
              top-1/2
              -translate-y-1/2
              z-20
              w-14
              h-14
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
              product-next
              absolute
              right-[-70px]
              top-1/2
              -translate-y-1/2
              z-20
              w-14
              h-14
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

        <div className="mt-10 flex justify-center">

          <button
            className="
              flex
              items-center
              gap-3
              px-8
              py-4
              rounded-2xl
              border
              border-[#F2994A]
              text-[#F2994A]
              font-semibold
              transition-all
              duration-300
              hover:bg-[#F2994A]
              hover:text-black
            "
          >
            Xem tất cả sản phẩm
            <FaArrowRight />
          </button>

        </div>

      </div>

    </section>
  );
}

export default ProductSection;
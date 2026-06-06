import {
  FiAward,
  FiClock,
  FiLayers,
  FiHeadphones,
} from "react-icons/fi";

import { processSteps } from "../../data/process";

import ideaImg from "../../assets/process/idea.jpg";
import designImg from "../../assets/process/design.jpg";
import printImg from "../../assets/process/print.jpg";
import finishImg from "../../assets/process/finish.jpg";

import productBg from "../../assets/hero5.png";

const processImages = [
  ideaImg,
  designImg,
  printImg,
  finishImg,
];

function ProcessSection() {
  return (
    <section id="process" className="relative min-h-screen overflow-hidden bg-black py-16">

      {/* Background Glow */}

      {/* Background Image */}

      <img
        src={productBg}
        alt=""
        className="
    absolute
    inset-0
    w-full
    h-full
    object-cover
    opacity-[0.08]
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

      <div className="relative max-w-[1400px] mx-auto px-6">

        {/* Header */}

        <div className="text-center max-w-5xl mx-auto">

          <span className="text-[#F2994A] uppercase tracking-[4px] font-semibold">
            Quy trình làm việc
          </span>

          <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-white leading-tight">
            Từ ý tưởng đến sản phẩm hoàn thiện
          </h2>

          <p className="mt-4 text-base text-gray-400 leading-relaxed">
            Lang3D đồng hành cùng bạn trong từng công đoạn để tạo ra những
            sản phẩm chất lượng và ấn tượng nhất.
          </p>

        </div>

        {/* Steps */}

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

          {processSteps.map((item, index) => {
            const Icon = item.icon;

            return (
              <div key={item.id} className="relative">

                {/* Connector */}

                {index < processSteps.length - 1 && (
                  <div
                    className="
                      hidden
                      xl:block
                      absolute
                      top-[115px]
                      right-[-40px]
                      w-[80px]
                      border-t
                      border-dashed
                      border-[#F2994A]
                    "
                  >
                    <div className="absolute right-[-6px] top-[-6px] w-3 h-3 rounded-full bg-[#F2994A]" />
                  </div>
                )}

                <div
                  className="
                    h-full
                    overflow-hidden
                    rounded-[24px]
                    border
                    border-[#F2994A40]
                    bg-white/[0.03]
                    backdrop-blur-md
                    transition-all
                    duration-500
                    hover:border-[#F2994A]
                    hover:-translate-y-1
                  "
                >

                  {/* Step Number */}

                  <div
                    className="
                      absolute
                      left-4
                      top-4
                      z-20
                      w-10
                      h-10
                      rounded-full
                      border
                      border-[#F2994A]
                      bg-black/80
                      flex
                      items-center
                      justify-center
                      text-[#F2994A]
                      text-sm
                      font-bold
                    "
                  >
                    {item.step}
                  </div>

                  {/* Image */}

                  <div className="relative h-[220px] overflow-hidden">

                    <img
                      src={processImages[index]}
                      alt={item.title}
                      className="
                        h-full
                        w-full
                        object-cover
                        transition-transform
                        duration-700
                        hover:scale-105
                      "
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

                  </div>

                  {/* Icon */}

                  <div className="relative flex justify-center">

                    <div
                      className="
                        absolute
                        -top-7
                        w-14
                        h-14
                        rounded-full
                        border
                        border-[#F2994A]
                        bg-[#1A120A]
                        flex
                        items-center
                        justify-center
                        text-[#F2994A]
                        shadow-[0_0_20px_rgba(242,153,74,0.3)]
                      "
                    >
                      <Icon size={24} />
                    </div>

                  </div>

                  {/* Content */}

                  <div className="px-6 pt-10 pb-6 text-center">

                    <h3 className="text-2xl font-bold text-white">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm text-gray-400 leading-relaxed line-clamp-3">
                      {item.description}
                    </p>

                  </div>

                </div>

              </div>
            );
          })}
        </div>

        {/* Features */}

        <div
          className="
            mt-10
            grid
            md:grid-cols-2
            xl:grid-cols-4
            rounded-[24px]
            border
            border-white/10
            bg-white/[0.03]
            backdrop-blur-md
          "
        >

          <Feature
            icon={<FiAward />}
            title="Chất lượng đảm bảo"
            text="Kiểm tra kỹ lưỡng từng công đoạn."
          />

          <Feature
            icon={<FiClock />}
            title="Đúng tiến độ"
            text="Cam kết hoàn thành đúng thời gian."
          />

          <Feature
            icon={<FiLayers />}
            title="Vật liệu cao cấp"
            text="An toàn, bền đẹp và thân thiện môi trường."
          />

          <Feature
            icon={<FiHeadphones />}
            title="Hỗ trợ tận tâm"
            text="Đồng hành cùng khách hàng mọi giai đoạn."
          />

        </div>

      </div>

    </section>
  );
}

function Feature({ icon, title, text }) {
  return (
    <div className="flex gap-4 p-6">

      <div
        className="
          w-12
          h-12
          rounded-full
          border
          border-[#F2994A]
          flex
          items-center
          justify-center
          text-[#F2994A]
          text-xl
          shrink-0
        "
      >
        {icon}
      </div>

      <div>

        <h4 className="text-white text-lg font-semibold">
          {title}
        </h4>

        <p className="mt-2 text-sm text-gray-400 leading-relaxed">
          {text}
        </p>

      </div>

    </div>
  );
}

export default ProcessSection;
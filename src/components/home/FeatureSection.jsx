import {
  FiPenTool,
  FiLayers,
  FiPackage,
  FiDollarSign,
  FiTruck,
  FiRefreshCw,
} from "react-icons/fi";

const features = [
  {
    icon: <FiPenTool size={28} />,
    title: "Thiết kế theo yêu cầu",
    description:
      "Từ ý tưởng, hình ảnh hoặc bản phác thảo của bạn thành mô hình thực tế.",
  },
  {
    icon: <FiLayers size={28} />,
    title: "In số lượng linh hoạt",
    description:
      "Nhận từ 1 sản phẩm đến số lượng lớn phù hợp mọi nhu cầu.",
  },
  {
    icon: <FiPackage size={28} />,
    title: "Chất lượng sắc nét",
    description:
      "Công nghệ in 3D hiện đại cho độ chính xác và hoàn thiện cao.",
  },
  {
    icon: <FiDollarSign size={28} />,
    title: "Chi phí tối ưu",
    description:
      "Không cần khuôn mẫu, tiết kiệm chi phí sản xuất và thử nghiệm.",
  },
  {
    icon: <FiTruck size={28} />,
    title: "Giao hàng toàn quốc",
    description:
      "Đóng gói cẩn thận và vận chuyển nhanh chóng đến mọi tỉnh thành.",
  },
  {
    icon: <FiRefreshCw size={28} />,
    title: "Hỗ trợ chỉnh sửa",
    description:
      "Tư vấn và điều chỉnh thiết kế trước khi sản xuất chính thức.",
  },
];

function FeatureSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        
        {/* Section Header */}

        <div className="text-center max-w-3xl mx-auto" data-aos="fade-up">
          <span
            className="
              inline-block
              px-4 py-2
              rounded-full
              bg-[#FFF4EA]
              text-[#F2994A]
              font-semibold
              text-sm
            "
          >
            Vì sao chọn Lang3D
          </span>

          <h2
            className="
              mt-5
              text-4xl
              lg:text-5xl
              font-bold
              text-[#2D2222]
            "
          >
            Giải pháp in 3D dành cho mọi ý tưởng
          </h2>

          <p
            className="
              mt-5
              text-lg
              text-gray-600
              leading-relaxed
            "
          >
            Từ sản phẩm cá nhân hóa đến mô hình trưng bày, Lang3D
            giúp biến ý tưởng thành hiện thực với chất lượng cao và
            quy trình đơn giản.
          </p>
        </div>

        {/* Feature Grid */}

        <div
          className="
            mt-16
            grid
            grid-cols-1
            md:grid-cols-2
            lg:grid-cols-3
            gap-8
          "
        >
          {features.map((feature, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="group bg-[#fffaf5] border border-[#efe5d8] rounded-[32px] p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_-30px_rgba(45,34,34,0.18)]"
            >
              {/* Icon */}

              <div
                className="
                  w-14
                  h-14
                  rounded-2xl
                  bg-[#FFF4EA]
                  flex
                  items-center
                  justify-center
                  text-[#F2994A]
                  group-hover:scale-110
                  transition
                "
              >
                {feature.icon}
              </div>

              {/* Content */}

              <h3 className="mt-6 text-xl font-bold text-[#2D2222]">
                {feature.title}
              </h3>

              <p className="mt-3 text-[#5f5a55] leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeatureSection;
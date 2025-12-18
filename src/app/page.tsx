"use client";

import Link from "next/link";
import { Header, Footer } from "@/components/layout";
import { Button, Card } from "@/components/ui";
import {
  FileText,
  Sparkles,
  Download,
  Share2,
  Palette,
  Shield,
  ArrowRight,
  CheckCircle2,
  Star,
  Users,
  Briefcase,
  GraduationCap,
} from "lucide-react";

const features = [
  {
    icon: Palette,
    title: "Mẫu CV đa dạng",
    description:
      "Hàng trăm mẫu CV được thiết kế chuyên nghiệp, phù hợp với mọi ngành nghề và cấp bậc.",
  },
  {
    icon: Sparkles,
    title: "Tùy chỉnh dễ dàng",
    description:
      "Trình chỉnh sửa trực quan, kéo thả đơn giản để tạo CV hoàn hảo theo phong cách riêng.",
  },
  {
    icon: Download,
    title: "Xuất PDF miễn phí",
    description:
      "Tải xuống CV dạng PDF chất lượng cao, sẵn sàng để gửi đến nhà tuyển dụng.",
  },
  {
    icon: Share2,
    title: "Chia sẻ trực tuyến",
    description:
      "Tạo link chia sẻ CV online, nhà tuyển dụng có thể xem CV của bạn mọi lúc mọi nơi.",
  },
  {
    icon: Shield,
    title: "Bảo mật thông tin",
    description:
      "Dữ liệu của bạn được mã hóa và bảo vệ an toàn với tiêu chuẩn bảo mật cao nhất.",
  },
  {
    icon: FileText,
    title: "Quản lý nhiều CV",
    description:
      "Tạo và quản lý nhiều phiên bản CV cho các vị trí ứng tuyển khác nhau.",
  },
];

const testimonials = [
  {
    name: "Nguyễn Văn Minh",
    role: "Software Developer",
    company: "Tech Corp",
    avatar: null,
    content:
      "MyCV giúp tôi tạo CV chuyên nghiệp trong vài phút. Giao diện trực quan, dễ sử dụng và có nhiều mẫu đẹp.",
    rating: 5,
  },
  {
    name: "Trần Thị Hương",
    role: "Marketing Executive",
    company: "Digital Agency",
    avatar: null,
    content:
      "Tôi đã thử nhiều công cụ tạo CV nhưng MyCV là tốt nhất. Xuất PDF miễn phí và chất lượng rất tốt.",
    rating: 5,
  },
  {
    name: "Lê Hoàng Nam",
    role: "Sinh viên năm cuối",
    company: "Đại học Bách Khoa",
    avatar: null,
    content:
      "Là sinh viên, tôi cần một công cụ miễn phí và dễ dùng. MyCV đáp ứng hoàn hảo nhu cầu của tôi.",
    rating: 5,
  },
];

const stats = [
  { value: "50K+", label: "Người dùng", icon: Users },
  { value: "100K+", label: "CV đã tạo", icon: FileText },
  { value: "500+", label: "Mẫu CV", icon: Palette },
  { value: "95%", label: "Hài lòng", icon: Star },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-primary via-slate-800 to-primary py-20 lg:py-32">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern
                  id="hero-grid"
                  width="60"
                  height="60"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 60 0 L 0 0 0 60"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#hero-grid)" />
            </svg>
          </div>

          {/* Floating Elements */}
          <div className="absolute top-20 left-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-slow delay-1000" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-4xl mx-auto">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-accent text-sm font-medium mb-8 animate-fade-in">
                <Sparkles className="w-4 h-4" />
                Miễn phí cho sinh viên và freelancer
              </div>

              {/* Heading */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 animate-slide-up">
                Tạo CV chuyên nghiệp
                <br />
                <span className="text-accent">chỉ trong vài phút</span>
              </h1>

              {/* Description */}
              <p className="text-lg sm:text-xl text-slate-300 mb-10 max-w-2xl mx-auto animate-slide-up stagger-2">
                Nền tảng tạo CV trực tuyến hàng đầu Việt Nam. Chọn mẫu, nhập
                thông tin và tải xuống CV hoàn chỉnh để gây ấn tượng với nhà
                tuyển dụng.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up stagger-3">
                <Button size="lg" variant="secondary" asChild>
                  <Link href="/register" className="gap-2">
                    Bắt đầu ngay miễn phí
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10" asChild>
                  <Link href="/templates">Xem mẫu CV</Link>
                </Button>
              </div>

              {/* Trust indicators */}
              <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-slate-400 text-sm animate-fade-in stagger-4">
                {[
                  { icon: CheckCircle2, text: "Không cần thẻ tín dụng" },
                  { icon: CheckCircle2, text: "Xuất PDF miễn phí" },
                  { icon: CheckCircle2, text: "Hỗ trợ tiếng Việt" },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <item.icon className="w-4 h-4 text-accent" />
                    {item.text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 bg-white border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-accent/10 text-accent mb-3">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="text-3xl font-bold text-primary mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-text-sub">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 lg:py-28 bg-section-bg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-text-main mb-4">
                Tại sao chọn MyCV?
              </h2>
              <p className="text-lg text-text-sub">
                Chúng tôi cung cấp tất cả những gì bạn cần để tạo một CV hoàn
                hảo và nổi bật trước nhà tuyển dụng.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <Card
                    key={index}
                    variant="elevated"
                    padding="lg"
                    hoverable
                    className="text-center"
                  >
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-accent/10 text-accent mb-4">
                      <Icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-lg font-semibold text-text-main mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-text-sub text-sm">{feature.description}</p>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* How it works Section */}
        <section className="py-20 lg:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-text-main mb-4">
                Tạo CV trong 3 bước đơn giản
              </h2>
              <p className="text-lg text-text-sub">
                Quy trình đơn giản, nhanh chóng giúp bạn có CV chuyên nghiệp
                ngay lập tức.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
              {[
                {
                  step: "01",
                  title: "Chọn mẫu CV",
                  description:
                    "Duyệt qua hàng trăm mẫu CV được thiết kế chuyên nghiệp và chọn mẫu phù hợp.",
                  icon: Palette,
                },
                {
                  step: "02",
                  title: "Nhập thông tin",
                  description:
                    "Điền thông tin cá nhân, kinh nghiệm và kỹ năng vào các trường có sẵn.",
                  icon: FileText,
                },
                {
                  step: "03",
                  title: "Tải xuống & Chia sẻ",
                  description:
                    "Xuất CV dạng PDF hoặc tạo link chia sẻ trực tuyến cho nhà tuyển dụng.",
                  icon: Download,
                },
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className="relative text-center">
                    {/* Connector Line */}
                    {index < 2 && (
                      <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-border" />
                    )}

                    <div className="relative z-10">
                      <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary text-white mb-6">
                        <Icon className="w-10 h-10" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-accent text-primary text-sm font-bold flex items-center justify-center">
                        {item.step}
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold text-text-main mb-3">
                      {item.title}
                    </h3>
                    <p className="text-text-sub">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Target Audience Section */}
        <section className="py-20 lg:py-28 bg-section-bg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-text-main mb-6">
                  Dành cho mọi đối tượng
                </h2>
                <p className="text-lg text-text-sub mb-8">
                  Dù bạn là sinh viên mới ra trường hay chuyên gia giàu kinh
                  nghiệm, MyCV đều có giải pháp phù hợp cho bạn.
                </p>

                <div className="space-y-6">
                  {[
                    {
                      icon: GraduationCap,
                      title: "Sinh viên & Fresher",
                      description:
                        "Tạo CV ấn tượng dù chưa có nhiều kinh nghiệm làm việc.",
                    },
                    {
                      icon: Briefcase,
                      title: "Chuyên gia & Quản lý",
                      description:
                        "Thể hiện kinh nghiệm và thành tích một cách chuyên nghiệp.",
                    },
                    {
                      icon: Sparkles,
                      title: "Freelancer & Creative",
                      description:
                        "Portfolio và CV sáng tạo để nổi bật trước khách hàng.",
                    },
                  ].map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <div key={index} className="flex gap-4">
                        <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-text-main mb-1">
                            {item.title}
                          </h3>
                          <p className="text-sm text-text-sub">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="relative">
                {/* Preview Cards */}
                <div className="relative z-10">
                  <div className="bg-white rounded-2xl shadow-2xl p-6 transform rotate-3 hover:rotate-0 transition-transform duration-300">
                    <div className="aspect-[3/4] bg-section-bg rounded-lg flex items-center justify-center">
                      <FileText className="w-16 h-16 text-border" />
                    </div>
                  </div>
                  <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-4 transform -rotate-6 hover:rotate-0 transition-transform duration-300">
                    <div className="aspect-[3/4] w-48 bg-section-bg rounded-lg flex items-center justify-center">
                      <FileText className="w-10 h-10 text-border" />
                    </div>
                  </div>
                </div>

                {/* Background decoration */}
                <div className="absolute -top-4 -right-4 w-full h-full bg-accent/20 rounded-2xl -z-10" />
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 lg:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-text-main mb-4">
                Được tin dùng bởi hàng nghìn người
              </h2>
              <p className="text-lg text-text-sub">
                Xem những gì người dùng nói về trải nghiệm sử dụng MyCV.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.map((testimonial, index) => (
                <Card key={index} variant="bordered" padding="lg">
                  {/* Rating */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>

                  {/* Content */}
                  <p className="text-text-sub mb-6">&ldquo;{testimonial.content}&rdquo;</p>

                  {/* Author */}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-section-bg flex items-center justify-center font-medium text-text-sub">
                      {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)}
                    </div>
                    <div>
                      <div className="font-medium text-text-main">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-text-sub">
                        {testimonial.role} tại {testimonial.company}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 lg:py-28 bg-primary relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern
                  id="cta-grid"
                  width="40"
                  height="40"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 40 0 L 0 0 0 40"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#cta-grid)" />
            </svg>
          </div>

          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Sẵn sàng tạo CV của bạn?
            </h2>
            <p className="text-lg text-slate-300 mb-10 max-w-2xl mx-auto">
              Tham gia cùng hàng nghìn người đã tạo CV thành công với MyCV. Hoàn
              toàn miễn phí, không cần thẻ tín dụng.
            </p>
            <Button size="lg" variant="secondary" asChild>
              <Link href="/register" className="gap-2">
                Tạo CV miễn phí ngay
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}


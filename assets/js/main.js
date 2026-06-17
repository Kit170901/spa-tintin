/* ==========================================================================
   TINTINSPA - Giao diện hiện đại, sang trọng, nhẹ nhàng
   JavaScript Logic & Translations (Đa ngôn ngữ & Tương tác)
   ========================================================================== */

// 1. DATA DỊCH THUẬT (5 Ngôn ngữ)
const translations = {
    vi: {
        hotline: "Hotline: 1900 1234",
        email: "Email: info@tintinspa.vn",
        hours: "Giờ mở cửa: 09:00 - 22:00",
        lang_name: "Tiếng Việt",
        nav_home: "TRANG CHỦ",
        nav_about: "VỀ TINTINSPA",
        nav_services: "DỊCH VỤ",
        nav_offers: "Ưu đãi",
        nav_products: "Sản phẩm",
        nav_news: "Tin tức",
        nav_contact: "LIÊN HỆ",
        btn_book_now: "ĐẶT LỊCH NGAY",
        hero_eyebrow: "Saigon Aesthetic Spa",
        hero_title: "Đến TINTINSPA, tìm về<br>một nhịp nghỉ vừa vặn",
        hero_desc: "TINTINSPA mang đến những liệu trình chăm sóc sức khỏe và sắc đẹp toàn diện, giúp bạn thư giãn, tái tạo năng lượng và tỏa sáng mỗi ngày.",
        btn_watch_video: "Xem video",
        booking_title: "Đặt lịch hẹn",
        booking_subtitle: "Chọn dịch vụ và thời gian phù hợp",
        label_service: "Chọn dịch vụ",
        label_branch: "Chọn chi nhánh",
        label_date: "Chọn ngày",
        label_time: "Chọn giờ",
        label_fullname: "Họ và tên",
        label_phone: "Số điện thoại",
        placeholder_fullname: "Nhập họ và tên của bạn",
        placeholder_phone: "Nhập số điện thoại",
        btn_submit: "TIẾP TỤC ĐẶT LỊCH",
        select_service_placeholder: "-- Chọn dịch vụ chăm sóc --",
        select_branch_placeholder: "-- Chọn chi nhánh gần nhất --",
        branch_1: "Quận 1: 12 Nguyễn Huệ, TP. HCM",
        branch_2: "Quận 3: 154 Võ Thị Sáu, TP. HCM",
        branch_3: "Quận 7: 85 Nguyễn Thị Thập, TP. HCM",
        opt_massage: "Massage Thư Giãn (60 phút)",
        opt_facial: "Chăm Sóc Da Mặt (60 phút)",
        opt_whitening: "Tắm Trắng Toàn Thân (90 phút)",
        opt_body: "Trị Liệu Body (75 phút)",
        opt_foot: "Foot Massage (45 phút)",
        benefit1_title: "100% Thiên nhiên",
        benefit1_desc: "Sản phẩm organic hoàn toàn an toàn",
        benefit2_title: "Kỹ thuật chuyên nghiệp",
        benefit2_desc: "Đội ngũ kỹ thuật viên giàu kinh nghiệm",
        benefit3_title: "Không gian thư giãn",
        benefit3_desc: "Thiết kế yên tĩnh, sang trọng, thanh lịch",
        benefit4_title: "Đặt lịch dễ dàng",
        benefit4_desc: "Nhanh chóng, tiện lợi, hỗ trợ 24/7",
        services_eyebrow: "Dịch vụ nổi bật",
        services_title: "Chăm sóc toàn diện cho sức khỏe & sắc đẹp",
        services_subtitle: "Tận hưởng các liệu trình trị liệu được thiết kế chuyên biệt để nuôi dưỡng làn da và tâm hồn của bạn.",
        duration_mins: "phút",
        btn_book: "Đặt lịch",
        service1_title: "Massage Thư Giãn",
        service1_desc: "Giảm căng thẳng, kích hoạt tuần hoàn máu toàn thân và tái tạo năng lượng với tinh dầu tự nhiên.",
        service2_title: "Chăm Sóc Da Mặt",
        service2_desc: "Làm sạch sâu, nuôi dưỡng tế bào da khỏe mạnh, cấp ẩm tức thì cho làn da rạng rỡ và tươi trẻ.",
        service3_title: "Tắm Trắng Toàn Thân",
        service3_desc: "Công nghệ hiện đại kết hợp thảo mộc quý hiếm giúp nâng tone da an toàn, mịn màng tự nhiên.",
        service4_title: "Trị Liệu Body",
        service4_desc: "Đánh tan mỡ thừa tích tụ, hỗ trợ săn chắc cơ thể bằng phương pháp ấn huyệt và massage chuyên sâu.",
        service5_title: "Foot Massage",
        service5_desc: "Bấm huyệt bàn chân chuyên nghiệp giúp giảm mệt mỏi, đả thông kinh mạch và cải thiện chất lượng giấc ngủ.",
        offers_eyebrow: "Ưu đãi đặc biệt",
        offers_title: "Ưu đãi tháng 5 - Thư giãn trọn vẹn",
        offers_subtitle: "Hãy dành thời gian chăm sóc bản thân với các chương trình khuyến mãi độc quyền từ chúng tôi.",
        btn_view_details: "XEM CHI TIẾT",
        offer1_title: "Giảm đến 20%",
        offer1_desc: "Tất cả các dịch vụ chăm sóc da mặt chuyên sâu.",
        offer2_title: "Giảm đến 15%",
        offer2_desc: "Gói liệu trình Body & Massage kết hợp đá nóng.",
        offer3_title: "Tặng ngay 1 buổi",
        offer3_desc: "Khi đăng ký mua liệu trình từ 1 triệu đồng trở lên.",
        about_eyebrow: "Về TINTINSPA",
        about_title: "TINTINSPA - Nơi vẻ đẹp bắt đầu từ sự thư giãn",
        about_desc: "Với sứ mệnh mang đến những trải nghiệm chăm sóc sức khỏe và sắc đẹp cao cấp, TINTINSPA luôn không ngừng nghiên cứu và cập nhật những công nghệ trị liệu tiên tiến từ thiên nhiên, kết hợp dịch vụ tận tâm để phục vụ khách hàng tốt nhất.",
        btn_learn_more: "TÌM HIỂU THÊM",
        stat1_label: "Năm kinh nghiệm",
        stat2_label: "Kỹ thuật viên",
        stat3_label: "Khách hàng tin tưởng",
        stat4_label: "Đánh giá hài lòng",
        testimonials_eyebrow: "Khách hàng nói gì",
        testimonials_title: "Cảm xúc chân thực từ khách hàng",
        client1_name: "Nguyễn Thảo Vy",
        client1_role: "Khách hàng thân thiết",
        client1_comment: "Không gian sang trọng, dịch vụ tuyệt vời, nhân viên nhiệt tình và chuyên nghiệp. Tôi rất hài lòng và chắc chắn sẽ quay lại thường xuyên cùng bạn bè!",
        client2_name: "Trần Anh Khoa",
        client2_role: "Khách hàng doanh nhân",
        client2_comment: "Sau những giờ làm việc căng thẳng, liệu trình massage đá nóng ở TINTINSPA thực sự giúp tôi hồi phục thể lực rất nhanh. Không gian rất yên tĩnh và thư giãn.",
        client3_name: "Phan Lê Quỳnh Anh",
        client3_role: "Khách hàng văn phòng",
        client3_comment: "Liệu trình chăm sóc da mặt ở đây cực kỳ chất lượng. Da tôi sáng khỏe hơn hẳn sau 3 buổi. Sản phẩm dùng hoàn toàn organic nên rất an tâm.",
        newsletter_title: "ĐĂNG KÝ NHẬN ƯU ĐÃI",
        newsletter_desc: "Nhập email của bạn để nhận ngay thông tin khuyến mãi và các bí quyết làm đẹp mới nhất từ TINTINSPA.",
        placeholder_email: "Nhập email của bạn tại đây...",
        footer_slogan: "Tinh hoa trị liệu, nâng niu từ thiên nhiên. Nơi kiến tạo vẻ đẹp và sự cân bằng trong cuộc sống của bạn.",
        footer_col_contact: "LIÊN HỆ",
        footer_address: "Địa chỉ: 12 Nguyễn Huệ, Q.1, TP. Hồ Chí Minh",
        footer_col_services: "DỊCH VỤ",
        footer_col_about: "VỀ TINTINSPA",
        footer_col_support: "HỖ TRỢ",
        faq: "Câu hỏi thường gặp",
        privacy: "Chính sách bảo mật",
        terms: "Điều khoản sử dụng",
        payment_policy: "Chính sách thanh toán",
        refund_policy: "Chính sách hoàn hủy",
        footer_col_app: "TẢI ỨNG DỤNG",
        footer_social_title: "KẾT NỐI VỚI CHÚNG TÔI",
        copyright: "© 2026 TINTINSPA. Bảo lưu mọi quyền.",
        chat_tooltip: "Chat với chúng tôi",
        success_title: "Đặt lịch thành công!",
        success_msg: "Cảm ơn quý khách, TINTINSPA sẽ liên hệ xác nhận lịch hẹn trong thời gian sớm nhất qua số điện thoại đã đăng ký.",
        btn_close: "ĐÓNG",
        err_name: "Vui lòng nhập họ và tên của bạn.",
        err_phone: "Vui lòng nhập số điện thoại hợp lệ (8 - 11 chữ số).",
        err_email: "Vui lòng nhập địa chỉ email hợp lệ.",
        nav_space: "KHÔNG GIAN SPA",
        nav_gift: "PHIẾU QUÀ TẶNG",
        nav_qa: "Q&A",
        btn_book_hero: "ĐẶT LỊCH VỚI TINTINSPA",
        btn_gift: "PHIẾU QUÀ TẶNG",
        branch_l_title: "TINTINSPA SIGNATURE",
        branch_l_address: "12 Nguyễn Huệ, Quận 1, TP.HCM",
        branch_l_hotline: "Hotline: 0909 123 456",
        branch_l_channels: "Zalo / WhatsApp / Line",
        branch_l_hours: "Mở cửa từ 09:00 đến 22:00",
        branch_r_title: "TINTINSPA GARDEN",
        branch_r_address: "40D Phạm Ngọc Thạch, Quận 3, TP.HCM",
        branch_r_hotline: "Hotline: 0909 987 654",
        branch_r_channels: "Zalo / WhatsApp / Line",
        branch_r_hours: "Mở cửa từ 09:00 đến 22:30",
        tooltip: "Đặt lịch hẹn ngay",
        gift_alert: "Cảm ơn bạn đã quan tâm đến Phiếu quà tặng của TINTINSPA. Bộ phận chăm sóc khách hàng sẽ liên hệ tư vấn chi tiết trong ít phút!",
    },
    en: {
        hotline: "Hotline: 1900 1234",
        email: "Email: info@tintinspa.vn",
        hours: "Opening hours: 09:00 - 22:00",
        lang_name: "English",
        nav_home: "HOME",
        nav_about: "ABOUT TINTINSPA",
        nav_services: "SERVICES",
        nav_offers: "Offers",
        nav_products: "Products",
        nav_news: "News",
        nav_contact: "CONTACT",
        btn_book_now: "BOOK NOW",
        hero_eyebrow: "Saigon Aesthetic Spa",
        hero_title: "Return to TINTINSPA,<br>discover your perfect pause",
        hero_desc: "TINTINSPA offers comprehensive beauty and wellness therapies to help you relax, rejuvenate, and radiate vitality every single day.",
        btn_watch_video: "Watch video",
        booking_title: "Book an Appointment",
        booking_subtitle: "Choose your preferred service and time",
        label_service: "Select Service",
        label_branch: "Select Branch",
        label_date: "Select Date",
        label_time: "Select Time",
        label_fullname: "Full Name",
        label_phone: "Phone Number",
        placeholder_fullname: "Enter your full name",
        placeholder_phone: "Enter your phone number",
        btn_submit: "PROCEED TO BOOK",
        select_service_placeholder: "-- Select service --",
        select_branch_placeholder: "-- Select branch --",
        branch_1: "Dist 1: 12 Nguyen Hue, HCMC",
        branch_2: "Dist 3: 154 Vo Thi Sau, HCMC",
        branch_3: "Dist 7: 85 Nguyen Thi Thap, HCMC",
        opt_massage: "Relaxing Massage (60 mins)",
        opt_facial: "Facial Care Treatment (60 mins)",
        opt_whitening: "Body Whitening (90 mins)",
        opt_body: "Body Therapy (75 mins)",
        opt_foot: "Foot Massage (45 mins)",
        benefit1_title: "100% Organic",
        benefit1_desc: "Completely safe botanical products",
        benefit2_title: "Professional Skills",
        benefit2_desc: "Highly experienced therapist team",
        benefit3_title: "Relaxing Ambience",
        benefit3_desc: "Quiet, luxurious, and elegant design",
        benefit4_title: "Easy Booking",
        benefit4_desc: "Fast, convenient, 24/7 client support",
        services_eyebrow: "Our Services",
        services_title: "Holistic Care for Body, Mind & Soul",
        services_subtitle: "Indulge in our carefully tailored therapeutic treatments designed to nourish your skin and calm your mind.",
        duration_mins: "mins",
        btn_book: "Book Now",
        service1_title: "Relaxing Massage",
        service1_desc: "Relieve tension, stimulate circulation, and restore energy with pure essential oils.",
        service2_title: "Facial Skincare",
        service2_desc: "Deeply cleanse, nourish skin cells, and hydrate immediately for a luminous, youthful look.",
        service3_title: "Body Whitening",
        service3_desc: "Modern technology combined with precious herbs to safely brighten and smooth your skin.",
        service4_title: "Body Therapy",
        service4_desc: "Sculpt and tone your body with professional acupressure and intensive massage techniques.",
        service5_title: "Foot Massage",
        service5_desc: "Professional foot reflexology to relieve fatigue, clear meridians, and improve sleep quality.",
        offers_eyebrow: "Special Offers",
        offers_title: "May Promotion - Absolute Relaxation",
        offers_subtitle: "Take your time to pamper yourself with our exclusive promotional deals.",
        btn_view_details: "VIEW DETAILS",
        offer1_title: "Up to 20% Off",
        offer1_desc: "All intensive facial skincare treatments.",
        offer2_title: "Up to 15% Off",
        offer2_desc: "Body therapy & hot stone massage packages.",
        offer3_title: "Free 1 Session",
        offer3_desc: "For any course purchase starting from 1 million VND.",
        about_eyebrow: "About TINTINSPA",
        about_title: "TINTINSPA - Where Beauty Begins with Relaxation",
        about_desc: "With a mission to deliver premium health and beauty experiences, TINTINSPA continuously studies and updates advanced treatments inspired by nature, combined with heartfelt hospitality to serve our clients best.",
        btn_learn_more: "LEARN MORE",
        stat1_label: "Years of Experience",
        stat2_label: "Specialized Therapists",
        stat3_label: "Happy Clients",
        stat4_label: "5-Star Ratings",
        testimonials_eyebrow: "Testimonials",
        testimonials_title: "True Feelings From Our Clients",
        client1_name: "Thao Vy Nguyen",
        client1_role: "Loyal Client",
        client1_comment: "Elegant space, exceptional service, and very warm, professional staff. I am extremely satisfied and will definitely return regularly with my friends!",
        client2_name: "Khoa Anh Tran",
        client2_role: "Business Owner",
        client2_comment: "After long stressful hours, the hot stone massage at TINTINSPA truly helps me recover my energy rapidly. The environment is wonderfully quiet and soothing.",
        client3_name: "Quynh Anh Quynh",
        client3_role: "Office Professional",
        client3_comment: "The facial treatments here are of top quality. My skin is noticeably brighter after just 3 sessions. I feel very safe with their 100% organic products.",
        newsletter_title: "NEWSLETTER SIGNUP",
        newsletter_desc: "Subscribe to our newsletter to receive exclusive offers and the latest beauty secrets from TINTINSPA.",
        placeholder_email: "Enter your email address...",
        footer_slogan: "Therapeutic essence, nurtured by nature. The place to create beauty and balance in your life.",
        footer_col_contact: "CONTACT US",
        footer_address: "Address: 12 Nguyen Hue, Dist 1, HCMC",
        footer_col_services: "SERVICES",
        footer_col_about: "ABOUT TINTINSPA",
        footer_col_support: "SUPPORT",
        faq: "FAQs",
        privacy: "Privacy Policy",
        terms: "Terms of Use",
        payment_policy: "Payment Methods",
        refund_policy: "Refund & Cancellation",
        footer_col_app: "MOBILE APPS",
        footer_social_title: "CONNECT WITH US",
        copyright: "© 2026 TINTINSPA. All rights reserved.",
        chat_tooltip: "Chat with us",
        success_title: "Booking Successful!",
        success_msg: "Thank you! TINTINSPA will contact you shortly to confirm your appointment at your registered phone number.",
        btn_close: "CLOSE",
        err_name: "Please enter your full name.",
        err_phone: "Please enter a valid phone number (8 - 11 digits).",
        err_email: "Please enter a valid email address.",
        nav_space: "SPA SPACE",
        nav_gift: "GIFT CERTIFICATE",
        nav_qa: "Q&A",
        btn_book_hero: "BOOK APPOINTMENT WITH TINTINSPA",
        btn_gift: "GIFT CERTIFICATE",
        branch_l_title: "TINTINSPA SIGNATURE",
        branch_l_address: "12 Nguyen Hue, Dist 1, HCMC",
        branch_l_hotline: "Hotline: 0909 123 456",
        branch_l_channels: "Zalo / WhatsApp / Line",
        branch_l_hours: "Open from 09:00 AM to 10:00 PM",
        branch_r_title: "TINTINSPA GARDEN",
        branch_r_address: "40D Pham Ngoc Thach, Dist 3, HCMC",
        branch_r_hotline: "Hotline: 0909 987 654",
        branch_r_channels: "Zalo / WhatsApp / Line",
        branch_r_hours: "Open from 09:00 AM to 10:30 PM",
        tooltip: "Book appointment now",
        gift_alert: "Thank you for your interest in TINTINSPA Gift Certificates. Our customer care team will contact you in a few minutes!",
    },
    zh: {
        hotline: "热线电话: 1900 1234",
        email: "电子邮件: info@tintinspa.vn",
        hours: "营业时间: 09:00 - 22:00",
        lang_name: "中文",
        nav_home: "首页",
        nav_about: "关于我们",
        nav_services: "服务项目",
        nav_offers: "优惠活动",
        nav_products: "护肤产品",
        nav_news: "最新动态",
        nav_contact: "联系我们",
        btn_book_now: "立即预约",
        hero_eyebrow: "西贡美学水疗中心",
        hero_title: "回归 TINTINSPA，<br>寻找您恰到好处的宁静",
        hero_desc: "TINTINSPA提供全方位的美丽与健康疗法，助您放松身心、重焕活力，并散发每日光彩。",
        btn_watch_video: "观看视频",
        booking_title: "预约服务",
        booking_subtitle: "选择您喜爱的服务和时间",
        label_service: "选择项目",
        label_branch: "选择分店",
        label_date: "选择日期",
        label_time: "选择时间",
        label_fullname: "您的姓名",
        label_phone: "电话号码",
        placeholder_fullname: "请输入您的姓名",
        placeholder_phone: "请输入您的电话号码",
        btn_submit: "确认预约",
        select_service_placeholder: "-- 请选择项目 --",
        select_branch_placeholder: "-- 请选择分店 --",
        branch_1: "第一郡: 胡志明市第一郡阮惠街12号",
        branch_2: "第三郡: 胡志明市第三郡武氏六街154号",
        branch_3: "第七郡: 胡志明市第七郡阮氏什街85号",
        opt_massage: "全身舒缓按摩 (60分钟)",
        opt_facial: "面部深层护理 (60分钟)",
        opt_whitening: "全身美白护理 (90分钟)",
        opt_body: "身体理疗疗程 (75分钟)",
        opt_foot: "专业足底按摩 (45分钟)",
        benefit1_title: "100% 纯天然",
        benefit1_desc: "全有机植物护肤产品，安全放心",
        benefit2_title: "专业技艺",
        benefit2_desc: "经验丰富的专业理疗师团队",
        benefit3_title: "静谧空间",
        benefit3_desc: "幽静、奢华且高雅的现代环境设计",
        benefit4_title: "轻松预约",
        benefit4_desc: "便捷、高效，全天候客户支持",
        services_eyebrow: "特色项目",
        services_title: "身体、心灵与灵魂的全面呵护",
        services_subtitle: "尽情享受我们精心为您定制的疗愈项目，滋养您的肌肤并平复您的思绪。",
        duration_mins: "分钟",
        btn_book: "立即预约",
        service1_title: "全身舒缓按摩",
        service1_desc: "采用纯天然精油，缓解紧张情绪，促进全身血液循环，恢复身体能量。",
        service2_title: "面部深层护理",
        service2_desc: "深层清洁毛孔，滋养肌肤细胞，即刻补水，使肌肤水润亮泽，重返年轻态。",
        service3_title: "全身美白护理",
        service3_desc: "先进科技与珍贵草本相结合，安全提升肤色，令全身肌肤白皙细腻。",
        service4_title: "身体理疗疗程",
        service4_desc: "配合专业穴位按摩与深层按压，有效塑形，紧致身体轮廓。",
        service5_title: "专业足底按摩",
        service5_desc: "通过专业的中医足底反射疗法，缓解双足疲劳，疏通经络，改善睡眠质量。",
        offers_eyebrow: "特别优惠",
        offers_title: "五月限时回馈 - 尊享放松时刻",
        offers_subtitle: "在百忙之中抽空宠爱自己，享受我们的专属特惠折扣。",
        btn_view_details: "查看详情",
        offer1_title: "最高八折优惠",
        offer1_desc: "所有面部深层护理与水疗项目。",
        offer2_title: "最高八五折优惠",
        offer2_desc: "身体理疗与热石按摩组合疗程。",
        offer3_title: "免费赠送1次",
        offer3_desc: "凡购买价值满100万越南盾及以上的疗程包。",
        about_eyebrow: "关于TINTINSPA",
        about_title: "TINTINSPA - 美丽始于身心放松",
        about_desc: "TINTINSPA的使命是提供奢华的健康与美丽体验。我们不断研究并引进源自大自然的先进理疗技术，结合贴心的五星级服务，旨在为每一位宾客带来完美的体验。",
        btn_learn_more: "了解更多",
        stat1_label: "年行业经验",
        stat2_label: "专业理疗师",
        stat3_label: "忠实顾客选择",
        stat4_label: "五星满意好评",
        testimonials_eyebrow: "宾客反馈",
        testimonials_title: "来自顾客的真实心声",
        client1_name: "阮草薇",
        client1_role: "老顾客",
        client1_comment: "环境优雅，服务无可挑剔，理疗师热情又专业。我非常满意，以后肯定会经常和朋友们一起来！",
        client2_name: "陈英科",
        client2_role: "商务人士",
        client2_comment: "在高强度的商务工作后，TINTINSPA的热石按摩真的帮我快速恢复了精力。环境安静，非常解压。",
        client3_name: "潘黎琼英",
        client3_role: "办公室白领",
        client3_comment: "这里的面部护理真的太棒了。做完3次之后，我的皮肤亮了许多。产品全都是有机的，用起来很放心。",
        newsletter_title: "订阅获取优惠",
        newsletter_desc: "输入您的邮箱地址，第一时间获取最新特惠信息以及TINTINSPA的美容保养秘诀。",
        placeholder_email: "请输入您的邮箱地址...",
        footer_slogan: "疗愈之精髓，大自然之呵护。打造美丽与身心平衡的避风港。",
        footer_col_contact: "联系我们",
        footer_address: "地址: 胡志明市第一郡阮惠街12号",
        footer_col_services: "服务项目",
        footer_col_about: "关于我们",
        footer_col_support: "服务与支持",
        faq: "常见问题",
        privacy: "隐私政策",
        terms: "服务条款",
        payment_policy: "付款方式",
        refund_policy: "退改退款政策",
        footer_col_app: "下载应用",
        footer_social_title: "关注我们",
        copyright: "© 2026 TINTINSPA。保留所有权利。",
        chat_tooltip: "与我们在线咨询",
        success_title: "预约成功！",
        success_msg: "非常感谢！TINTINSPA客服人员将很快拨打您的电话，确认本次预约时间。",
        btn_close: "关闭",
        err_name: "请输入您的姓名。",
        err_phone: "请输入有效的电话号码 (8 - 11 位数字)。",
        err_email: "请输入有效的电子邮箱地址。",
        nav_space: "水疗空间",
        nav_gift: "礼品券",
        nav_qa: "问答",
        btn_book_hero: "与 TINTINSPA 立即预约",
        btn_gift: "礼品券",
        branch_l_title: "TINTINSPA 招牌店",
        branch_l_address: "胡志明市第一郡阮惠街12号",
        branch_l_hotline: "热线电话: 0909 123 456",
        branch_l_channels: "Zalo / WhatsApp / Line",
        branch_l_hours: "营业时间 09:00 至 22:00",
        branch_r_title: "TINTINSPA 花园店",
        branch_r_address: "胡志明市第三郡武氏六街154号 (40D 范玉石)",
        branch_r_hotline: "热线电话: 0909 987 654",
        branch_r_channels: "Zalo / WhatsApp / Line",
        branch_r_hours: "营业时间 09:00 至 22:30",
        tooltip: "立即预约服务",
        gift_alert: "感谢您对 TINTINSPA 礼品券的关注。我们的客服团队将在几分钟内与您联系！",
    },
    ja: {
        hotline: "ホットライン: 1900 1234",
        email: "メール: info@tintinspa.vn",
        hours: "営業時間: 09:00 - 22:00",
        lang_name: "日本語",
        nav_home: "ホーム",
        nav_about: "サロンについて",
        nav_services: "メニュー",
        nav_offers: "キャンペーン",
        nav_products: "製品",
        nav_news: "お知らせ",
        nav_contact: "アクセス",
        btn_book_now: "今すぐ予約",
        hero_eyebrow: "サイゴン・エステティック・スパ",
        hero_title: "TINTINSPA で、<br>心地よい休息のひとときを",
        hero_desc: "TINTINSPAでは、心と体、そして本来の美しさを取り戻すトータルウェルネスケアを提供し、毎日の輝きをサポートします。",
        btn_watch_video: "動画を見る",
        booking_title: "ご予約はこちら",
        booking_subtitle: "ご希望のメニューと日時を選択してください",
        label_service: "メニューを選択",
        label_branch: "店舗を選択",
        label_date: "日付を選択",
        label_time: "時間を選択",
        label_fullname: "お名前",
        label_phone: "電話番号",
        placeholder_fullname: "お名前を入力してください",
        placeholder_phone: "電話番号を入力してください",
        btn_submit: "予約を進める",
        select_service_placeholder: "-- メニューを選択 --",
        select_branch_placeholder: "-- 店舗を選択 --",
        branch_1: "1区店: ホーチミン市1区グエンフエ通り12番地",
        branch_2: "3区店: ホーチミン市3区ボーティサウ通り154番地",
        branch_3: "7区店: ホーチミン市7区グエンティタップ通り85番地",
        opt_massage: "リラクゼーション・マッサージ (60分)",
        opt_facial: "フェイシャル・スキンケア (60分)",
        opt_whitening: "全身ホワイトニング (90分)",
        opt_body: "ボディ・トリートメント (75分)",
        opt_foot: "フット・マッサージ (45分)",
        benefit1_title: "100% オーガニック",
        benefit1_desc: "体に優しいオーガニック植物製品を使用",
        benefit2_title: "プロの確かな技術",
        benefit2_desc: "経験豊富な一流セラピストが在籍",
        benefit3_title: "極上のリラックス空間",
        benefit3_desc: "静かで洗練されたラグジュアリーな内装",
        benefit4_title: "簡単オンライン予約",
        benefit4_desc: "24時間いつでもスピーディーに予約完了",
        services_eyebrow: "おすすめメニュー",
        services_title: "心と身体を解きほぐす至福のケア",
        services_subtitle: "肌を潤し、心を穏やかに整えるために設計された、贅沢なトリートメントプログラムをお楽しみください。",
        duration_mins: "分",
        btn_book: "予約する",
        service1_title: "リラクゼーション・マッサージ",
        service1_desc: "天然のエッセンシャルオイルを使用し、緊張を和らげ、血行を促進してエネルギーを回復します。",
        service2_title: "フェイシャル・スキンケア",
        service2_desc: "毛穴の奥から洗浄し、肌細胞に栄養を行き渡らせ、瞬時にみずみずしい透明肌へと導きます。",
        service3_title: "全身ホワイトニング",
        service3_desc: "最先端技術と希少な和漢植物を組み合わせ、優しく滑らかで明るい肌トーンへと整えます。",
        service4_title: "ボディ・トリートメント",
        service4_desc: "ツボ押しと深部マッサージにより、不要な老廃物の排出を促し、ボディラインを引き締めます。",
        service5_title: "フット・マッサージ",
        service5_desc: "足裏の反射区を丁寧に刺激することで、疲労を回復し、経絡を整えて上質な睡眠を促します。",
        offers_eyebrow: "特別キャンペーン",
        offers_title: "5月の限定優待 - 心身のご褒美",
        offers_subtitle: "忙しい日常から離れ、当サロン限定の特別優待で自分自身を労わってあげましょう。",
        btn_view_details: "詳細を見る",
        offer1_title: "最大20% OFF",
        offer1_desc: "フェイシャルスキンケアおよびスパプログラム全メニュー。",
        offer2_title: "最大15% OFF",
        offer2_desc: "ボディセラピー＆ホットストーンマッサージコース。",
        offer3_title: "1回分無料プレゼント",
        offer3_desc: "100万ドン以上のコースパッケージをご契約の方限定。",
        about_eyebrow: "サロン紹介",
        about_title: "TINTINSPA - 美しさは心からのリラックスから",
        about_desc: "TINTINSPAの使命は、極上の健康と美しさをお届けすることです。大自然の恵みからインスピレーションを得た先進的なセラピー技術と、心を込めたおもてなしで、お客様へ最高の体験をお約束いたします。",
        btn_learn_more: "詳しく見る",
        stat1_label: "年の実績",
        stat2_label: "専属セラピスト",
        stat3_label: "リピーター様",
        stat4_label: "最高評価の口コミ",
        testimonials_eyebrow: "お客様の声",
        testimonials_title: "愛用者様からの嬉しいメッセージ",
        client1_name: "タオ・ヴィ・グエン",
        client1_role: "ロイヤルカスタマー",
        client1_comment: "とても素敵な内装で、サービスも素晴らしく、スタッフがいつも優しく丁寧に接してくれます。毎回大満足で、友達にもおすすめしています！",
        client2_name: "アン・コア・チャン",
        client2_role: "ビジネス経営者",
        client2_comment: "多忙な日々の中、こちらのホットストーンマッサージを受けると驚くほど体が軽くなります。非常に静かで心地よい空間です。",
        client3_name: "クイン・アン・ファン",
        client3_role: "オフィスワーカー",
        client3_comment: "スキンケアコースがとても気に入っています。3回の施術で肌のトーンが明るくなりました。オーガニック素材なので安心です。",
        newsletter_title: "メルマガ登録で限定特典",
        newsletter_desc: "メールアドレスをご登録いただくと、特別オファーやTINTINSPAがお届けする美容のコツをいち早くお届けします。",
        placeholder_email: "メールアドレスを入力...",
        footer_slogan: "自然が育む癒やしのエッセンス。美しさと心身のバランスを調和させる場所。",
        footer_col_contact: "お問い合わせ",
        footer_address: "住所: ホーチ Minh 市1区グエンフエ通り12番地",
        footer_col_services: "メニュー",
        footer_col_about: "会社概要",
        footer_col_support: "サポート",
        faq: "よくあるご質問",
        privacy: "プライバシーポリシー",
        terms: "利用規約",
        payment_policy: "お支払い方法",
        refund_policy: "キャンセル・返金規約",
        footer_col_app: "公式アプリ",
        footer_social_title: "公式アカウント",
        copyright: "© 2026 TINTINSPA. All rights reserved.",
        chat_tooltip: "チャットで相談する",
        success_title: "ご予約が完了しました",
        success_msg: "ありがとうございます。ご登録の電話番号へ、スタッフよりご予約内容確認のご連絡を差し上げます。",
        btn_close: "閉じる",
        err_name: "お名前を入力してください。",
        err_phone: "有効な電話番号（8〜11桁）を入力してください。",
        err_email: "有効なメールアドレスを入力してください。",
        nav_space: "スパ空間",
        nav_gift: "ギフト券",
        nav_qa: "よくある質問",
        btn_book_hero: "TINTINSPA で今すぐ予約",
        btn_gift: "ギフト券",
        branch_l_title: "TINTINSPA SIGNATURE",
        branch_l_address: "ホーチミン市1区グエンフエ通り12番地",
        branch_l_hotline: "ホットライン: 0909 123 456",
        branch_l_channels: "Zalo / WhatsApp / Line",
        branch_l_hours: "営業時間 09:00 〜 22:00",
        branch_r_title: "TINTINSPA GARDEN",
        branch_r_address: "ホーチミン市3区ファムゴックサック通り40D番地",
        branch_r_hotline: "ホットライン: 0909 987 654",
        branch_r_channels: "Zalo / WhatsApp / Line",
        branch_r_hours: "営業時間 09:00 〜 22:30",
        tooltip: "オンラインご予約",
        gift_alert: "TINTINSPA ギフト券にご興味をお持ちいただきありがとうございます。カスタマーケアチームより数分以内にご連絡いたします！",
    },
    ko: {
        hotline: "핫라인: 1900 1234",
        email: "이메일: info@tintinspa.vn",
        hours: "영업시간: 09:00 - 22:00",
        lang_name: "한국어",
        nav_home: "홈",
        nav_about: "스파 소개",
        nav_services: "서비스",
        nav_offers: "프로모션",
        nav_products: "제품",
        nav_news: "소식",
        nav_contact: "찾아오시는 길",
        btn_book_now: "지금 예약",
        hero_eyebrow: "사이공 에스테틱 스파",
        hero_title: "TINTINSPA로 돌아와,<br>완벽한 쉼을 마주해 보세요",
        hero_desc: "TINTINSPA는 몸과 마음의 건강과 균형 있는 아름다움을 가꿀 수 있는 종합 에스테틱 테라피를 통해 매일 눈부시게 빛나는 나를 마주하게 해 드립니다.",
        btn_watch_video: "동영상 보기",
        booking_title: "온라인 예약",
        booking_subtitle: "원하시는 서비스와 일정을 선택하세요",
        label_service: "서비스 선택",
        label_branch: "지점 선택",
        label_date: "날짜 선택",
        label_time: "시간 선택",
        label_fullname: "고객명",
        label_phone: "연락처",
        placeholder_fullname: "이름을 입력해 주세요",
        placeholder_phone: "전화번호를 입력해 주세요",
        btn_submit: "예약하기",
        select_service_placeholder: "-- 서비스 선택 --",
        select_branch_placeholder: "-- 지점 선택 --",
        branch_1: "1군 지점: 호치민시 1군 응우옌후에 거리 12",
        branch_2: "3군 지점: 호치민시 3군 보티사우 거리 154",
        branch_3: "7군 지점: 호치민시 7군 응우옌티땁 거리 85",
        opt_massage: "릴랙싱 아로마 마사지 (60분)",
        opt_facial: "페이셜 스킨케어 (60분)",
        opt_whitening: "전신 화이트닝 테라피 (90분)",
        opt_body: "바디 셰이핑 테라피 (75분)",
        opt_foot: "발 반사요법 마사지 (45분)",
        benefit1_title: "100% 유기농 제품",
        benefit1_desc: "천연 식물성 성분으로 안전하고 순한 케어",
        benefit2_title: "전문 테라피스트",
        benefit2_desc: "오랜 경력의 숙련된 전문가 상주",
        benefit3_title: "도심 속 힐링 공간",
        benefit3_desc: "프라이빗하고 고급스러운 안락한 시설",
        benefit4_title: "간편한 예약 시스템",
        benefit4_desc: "24시간 언제 어디서나 신속한 일정 조율",
        services_eyebrow: "추천 프로그램",
        services_title: "몸과 마음을 채우는 건강한 아름다움",
        services_subtitle: "거친 피부를 잠재우고 지친 일상에 평온함을 불어넣기 위해 세심하게 기획된 프리미엄 바디&스킨 테라피를 경험해 보세요.",
        duration_mins: "분",
        btn_book: "예약하기",
        service1_title: "릴랙싱 아로마 마사지",
        service1_desc: "100% 천연 오일만을 사용하여 뭉친 근육을 풀고 혈액순환을 촉진하며 지친 몸에 활력을 불어넣습니다.",
        service2_title: "페이셜 스킨케어",
        service2_desc: "모공 속 깊은 노폐물을 제거하고 영양을 집중 공급하여 생기 있고 촉촉한 피부로 가꿔 줍니다.",
        service3_title: "전신 화이트닝 테라피",
        service3_desc: "첨단 뷰티 기기와 귀한 한방 약재를 결합하여 자극 없이 맑고 환한 피부 톤을 선사합니다.",
        service4_title: "바디 셰이핑 테라피",
        service4_desc: "전통 경혈 마사지와 전문 슬리밍 테크닉을 활용해 흐트러진 바디라인을 잡아 줍니다.",
        service5_title: "발 반사요법 마사지",
        service5_desc: "발바닥의 반사구를 집중 자극하여 체내 독소 배출을 돕고 숙면을 유도하는 힐링 케어입니다.",
        offers_eyebrow: "특별 이벤트",
        offers_title: "5월 가정의 달 기념 특별 프로모션",
        offers_subtitle: "TINTINSPA가 준비한 특별 가격으로 나를 위한 편안한 쉼표를 선물해 보세요.",
        btn_view_details: "자세히 보기",
        offer1_title: "최대 20% 할인",
        offer1_desc: "페이셜 및 고급 케어 프로그램 전 품목.",
        offer2_title: "최대 15% 할인",
        offer2_desc: "바디 에센셜 마사지 및 스톤 힐링 패키지.",
        offer3_title: "1회 무료 서비스",
        offer3_desc: "100만 동 이상 스파 코스 티켓팅 시 증정.",
        about_eyebrow: "스파 소개",
        about_title: "TINTINSPA - 진정한 휴식에서 피어나는 아름다움",
        about_desc: "TINTINSPA는 바쁜 현대인들에게 격조 높은 웰니스 케어를 전하는 것을 최고의 가치로 삼고 있습니다. 자연에서 찾은 순수한 원료와 최고의 기술력, 정성스러운 서비스를 바탕으로 잊지 못할 힐링 가득한 하루를 약속드립니다.",
        btn_learn_more: "자세히 보기",
        stat1_label: "년의 운영 경력",
        stat2_label: "전문 테라피스트",
        stat3_label: "누적 예약 고객",
        stat4_label: "만족도 평점 5.0",
        testimonials_eyebrow: "고객 후기",
        testimonials_title: "고객님들이 전하는 생생한 쉼의 기록",
        client1_name: "타오 비 응우옌",
        client1_role: "우수 고객",
        client1_comment: "인테리어가 정말 아늑하고 고급스러워요. 직원분들도 아주 친절하며 갈 때마다 몸과 마음이 싹 풀리는 기분이라 친구들과 매주 방문합니다!",
        client2_name: "안 코아 트란",
        client2_role: "비즈니스 회원",
        client2_comment: "격무에 지친 날 TINTINSPA의 핫스톤 테라피를 받으면 피로가 순식간에 풀립니다. 프라이빗하고 조용해서 더욱 마음에 들어요.",
        client3_name: "퀸 안 판",
        client3_role: "직장인 고객",
        client3_comment: "피부 집중 관리 코스를 받고 얼굴이 많이 환해졌어요. 유기농 화장품만 사용하니까 예민한 피부임에도 안심하고 다닙니다.",
        newsletter_title: "소식지 구독 신청",
        newsletter_desc: "이메일 주소를 등록하시면 이벤트 정보 및 유용한 뷰티 팁을 메일로 보내 드립니다.",
        placeholder_email: "이메일 주소를 입력하세요...",
        footer_slogan: "자연이 선사하는 치유의 정수. 건강한 아름다움과 내적인 평온을 이루는 안식처.",
        footer_col_contact: "연락처",
        footer_address: "주소: 호치민시 1군 응우옌후에 거리 12",
        footer_col_services: "서비스",
        footer_col_about: "회사소개",
        footer_col_support: "고객지원",
        faq: "자주 묻는 질문",
        privacy: "개인정보 처리방침",
        terms: "이용 약관",
        payment_policy: "결제 안내",
        refund_policy: "환불 및 취소 규정",
        footer_col_app: "공식 앱 다운로드",
        footer_social_title: "공식 SNS 채널",
        copyright: "© 2026 TINTINSPA. All rights reserved.",
        chat_tooltip: "실시간 채팅 상담",
        success_title: "예약 완료",
        success_msg: "성공적으로 예약 접수되었습니다. 곧 담당 직원이 기재하신 번호로 전화를 드려 확정 예약을 도와드리겠습니다.",
        btn_close: "닫기",
        err_name: "이름을 입력해 주세요.",
        err_phone: "올바른 연락처 형식(8~11자리 숫자)을 입력해 주세요.",
        err_email: "올바른 이메일 주소를 입력해 주세요.",
        nav_space: "스파 공간",
        nav_gift: "선물권",
        nav_qa: "질문과 답변",
        btn_book_hero: "TINTINSPA 예약하기",
        btn_gift: "선물권",
        branch_l_title: "TINTINSPA SIGNATURE",
        branch_l_address: "호치민시 1군 응우옌후에 거리 12",
        branch_l_hotline: "핫라인: 0909 123 456",
        branch_l_channels: "Zalo / WhatsApp / Line",
        branch_l_hours: "영업시간 09:00 ~ 22:00",
        branch_r_title: "TINTINSPA GARDEN",
        branch_r_address: "호치민시 3군 팜응옥탁 거리 40D",
        branch_r_hotline: "핫라인: 0909 987 654",
        branch_r_channels: "Zalo / WhatsApp / Line",
        branch_r_hours: "영업시간 09:00 ~ 22:30",
        tooltip: "온라인 예약 신청",
        gift_alert: "TINTINSPA 선물권에 관심을 가져주셔서 감사합니다. 고객 지원 팀에서 몇 분 내로 연락드리겠습니다!",
    },
};

// 2. LOGIC ĐA NGÔN NGỮ
let currentLang = localStorage.getItem("tintin_spa_lang") || "vi";

function updateLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("tintin_spa_lang", lang);
    localStorage.setItem("tintin_spa_hero_lang", lang);

    // Cập nhật text cho các element có thuộc tính data-i18n
    const elements = document.querySelectorAll("[data-i18n]");
    elements.forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (translations[lang] && translations[lang][key]) {
            if (translations[lang][key].includes("<br>") || translations[lang][key].includes("©")) {
                el.innerHTML = translations[lang][key];
            } else {
                el.textContent = translations[lang][key];
            }
        }
    });

    // Cập nhật placeholders của các input
    const inputs = document.querySelectorAll("[data-i18n-placeholder]");
    inputs.forEach(input => {
        const key = input.getAttribute("data-i18n-placeholder");
        if (translations[lang] && translations[lang][key]) {
            input.setAttribute("placeholder", translations[lang][key]);
        }
    });

    // Cập nhật text hiển thị ở nút chọn ngôn ngữ hiện tại
    const currentLangText = document.querySelector(".lang-current-text");
    if (currentLangText) {
        currentLangText.textContent = lang.toUpperCase();
    }

    // Đánh dấu class active trong dropdown ngôn ngữ
    const options = document.querySelectorAll(".lang-option");
    options.forEach(opt => {
        if (opt.getAttribute("data-lang") === lang) {
            opt.classList.add("active");
        } else {
            opt.classList.remove("active");
        }
    });
}

// 3. EVENT LISTENERS & INITIALIZATION
document.addEventListener("DOMContentLoaded", () => {
    // Khởi tạo ngôn ngữ ban đầu
    updateLanguage(currentLang);

    // Xử lý đóng/mở Dropdown chọn ngôn ngữ
    const langSelector = document.querySelector(".lang-selector");
    const langBtn = document.querySelector(".lang-btn");
    
    if (langBtn && langSelector) {
        langBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            langSelector.classList.toggle("open");
        });
    }

    // Click chọn ngôn ngữ mới
    const langOptions = document.querySelectorAll(".lang-option");
    langOptions.forEach(opt => {
        opt.addEventListener("click", (e) => {
            e.preventDefault();
            const lang = opt.getAttribute("data-lang");
            updateLanguage(lang);
            langSelector.classList.remove("open");
        });
    });

    // Đóng dropdown khi click ngoài
    document.addEventListener("click", () => {
        if (langSelector) {
            langSelector.classList.remove("open");
        }
    });

    // Header sticky và đổi kiểu khi cuộn
    const header = document.getElementById("tintinHeader");
    function updateHeaderState() {
        if (header) {
            if (window.scrollY > 50) {
                header.classList.add("scrolled");
            } else {
                header.classList.remove("scrolled");
            }
        }
    }
    updateHeaderState();
    window.addEventListener("scroll", updateHeaderState);

    // Mobile Hamburger Menu
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");
    
    if (hamburger && navMenu) {
        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("open");
            navMenu.classList.toggle("open");
        });

        // Click nav-link thì đóng menu mobile
        const navLinks = document.querySelectorAll(".nav-link");
        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                hamburger.classList.remove("open");
                navMenu.classList.remove("open");
            });
        });
    }

    // Slider Dịch vụ nổi bật
    const slider = document.querySelector(".services-slider");
    const btnPrev = document.querySelector(".slider-btn-prev");
    const btnNext = document.querySelector(".slider-btn-next");

    if (slider && btnPrev && btnNext) {
        btnNext.addEventListener("click", () => {
            const cardWidth = slider.querySelector(".service-card").offsetWidth + 24;
            slider.scrollBy({ left: cardWidth, behavior: "smooth" });
        });

        btnPrev.addEventListener("click", () => {
            const cardWidth = slider.querySelector(".service-card").offsetWidth + 24;
            slider.scrollBy({ left: -cardWidth, behavior: "smooth" });
        });
    }

    // === LOGIC MỞ/ĐÓNG MODAL ĐẶT LỊCH ===
    const bookingModal = document.getElementById("booking-modal");
    const bookingForm = document.getElementById("spa-booking-form");
    const serviceSelect = document.getElementById("booking-service");
    const popupOverlay = document.getElementById("success-popup");

    const openBookingModal = (e) => {
        if (e) e.preventDefault();
        if (bookingModal) {
            bookingModal.classList.add("open");
        }
    };

    const closeBookingModal = () => {
        if (bookingModal) {
            bookingModal.classList.remove("open");
        }
    };

    const modalCloseBtn = document.querySelector(".booking-modal-close");
    if (modalCloseBtn) {
        modalCloseBtn.addEventListener("click", closeBookingModal);
    }
    if (bookingModal) {
        bookingModal.addEventListener("click", (e) => {
            if (e.target === bookingModal) {
                closeBookingModal();
            }
        });
    }

    // Gắn sự kiện mở modal đặt lịch cho các nút đặt lịch
    const bookNowBtns = document.querySelectorAll(".btn-book-now, .btn-book-action, .floating-schedule");
    bookNowBtns.forEach(btn => {
        btn.addEventListener("click", openBookingModal);
    });

    // Gắn sự kiện cho các nút "Đặt lịch" ở card dịch vụ
    const bookButtons = document.querySelectorAll(".btn-book-service");
    bookButtons.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            const serviceValue = btn.getAttribute("data-service");
            
            if (serviceSelect && serviceValue) {
                serviceSelect.value = serviceValue;
            }

            openBookingModal();
        });
    });

    // Form Đặt Lịch Submit & Validate
    const btnClosePopup = document.querySelector(".popup-close-btn");
    const btnCloseIconPopup = document.querySelector(".popup-close");

    if (bookingForm) {
        bookingForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const fullNameVal = document.getElementById("booking-name").value.trim();
            const phoneVal = document.getElementById("booking-phone").value.trim();

            if (!fullNameVal) {
                alert(translations[currentLang]["err_name"]);
                document.getElementById("booking-name").focus();
                return;
            }

            const phonePattern = /^[0-9]{8,11}$/;
            if (!phoneVal || !phonePattern.test(phoneVal)) {
                alert(translations[currentLang]["err_phone"]);
                document.getElementById("booking-phone").focus();
                return;
            }

            closeBookingModal();

            if (popupOverlay) {
                popupOverlay.classList.add("open");
                bookingForm.reset();
            }
        });
    }

    const closePopupFn = () => {
        if (popupOverlay) {
            popupOverlay.classList.remove("open");
        }
    };

    if (btnClosePopup) btnClosePopup.addEventListener("click", closePopupFn);
    if (btnCloseIconPopup) btnCloseIconPopup.addEventListener("click", closePopupFn);
    if (popupOverlay) {
        popupOverlay.addEventListener("click", (e) => {
            if (e.target === popupOverlay) {
                closePopupFn();
            }
        });
    }

    // Ràng buộc nút Phiếu Quà Tặng
    const giftBtns = document.querySelectorAll(".btn-gift-action");
    giftBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            alert(translations[currentLang]["gift_alert"]);
        });
    });

    // Newsletter Form
    const newsletterForm = document.getElementById("newsletter-form");
    if (newsletterForm) {
        newsletterForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector("input").value.trim();
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (!emailInput || !emailPattern.test(emailInput)) {
                alert(translations[currentLang]["err_email"]);
                return;
            }

            const successMsg = currentLang === "vi" ? "Cảm ơn bạn đã đăng ký nhận ưu đãi từ TINTINSPA!" 
                             : currentLang === "en" ? "Thank you for subscribing to TINTINSPA newsletter!"
                             : currentLang === "zh" ? "感谢您订阅TINTINSPA优惠信息！"
                             : currentLang === "ja" ? "TINTINSPAのメルマガへのご登録ありがとうございました！"
                             : "TINTINSPA 뉴스레터 구독을 감사드립니다!";
            alert(successMsg);
            newsletterForm.reset();
        });
    }

    // Logic Video Modal (Xem video)
    const videoBtnHero = document.querySelector(".btn-video");
    const videoBtnAbout = document.querySelector(".about-play-btn");
    
    const openVideoModal = (e) => {
        e.preventDefault();
        const modal = document.createElement("div");
        modal.style.position = "fixed";
        modal.style.top = "0";
        modal.style.left = "0";
        modal.style.width = "100%";
        modal.style.height = "100%";
        modal.style.backgroundColor = "rgba(0, 0, 0, 0.85)";
        modal.style.zIndex = "10001";
        modal.style.display = "flex";
        modal.style.alignItems = "center";
        modal.style.justifyContent = "center";
        modal.style.backdropFilter = "blur(10px)";
        modal.style.opacity = "0";
        modal.style.transition = "opacity 0.4s ease";

        const innerContainer = document.createElement("div");
        innerContainer.style.width = "90%";
        innerContainer.style.maxWidth = "800px";
        innerContainer.style.aspectRatio = "16/9";
        innerContainer.style.backgroundColor = "#000";
        innerContainer.style.position = "relative";
        innerContainer.style.borderRadius = "16px";
        innerContainer.style.overflow = "hidden";
        innerContainer.style.boxShadow = "0 20px 50px rgba(0,0,0,0.3)";

        const iframe = document.createElement("iframe");
        iframe.src = "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1";
        iframe.style.width = "100%";
        iframe.style.height = "100%";
        iframe.style.border = "none";
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
        iframe.allowFullscreen = true;

        const closeBtn = document.createElement("button");
        closeBtn.innerHTML = "&times;";
        closeBtn.style.position = "absolute";
        closeBtn.style.top = "-50px";
        closeBtn.style.right = "0";
        closeBtn.style.fontSize = "36px";
        closeBtn.style.color = "#fff";
        closeBtn.style.background = "none";
        closeBtn.style.cursor = "pointer";
        closeBtn.style.border = "none";

        innerContainer.appendChild(iframe);
        innerContainer.appendChild(closeBtn);
        modal.appendChild(innerContainer);
        document.body.appendChild(modal);

        setTimeout(() => {
            modal.style.opacity = "1";
        }, 50);

        const closeModal = () => {
            modal.style.opacity = "0";
            setTimeout(() => {
                modal.remove();
            }, 400);
        };

        closeBtn.addEventListener("click", closeModal);
        modal.addEventListener("click", (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    };

    if (videoBtnHero) videoBtnHero.addEventListener("click", openVideoModal);
    if (videoBtnAbout) videoBtnAbout.addEventListener("click", openVideoModal);

    // Chat widget action
    const chatBtn = document.querySelector(".floating-chat");
    if (chatBtn) {
        chatBtn.addEventListener("click", (e) => {
            e.preventDefault();
            const welcomeMsg = currentLang === "vi" ? "Chào bạn! TINTINSPA hỗ trợ trực tuyến qua hotline hoặc Zalo. Chúng tôi có thể giúp gì cho bạn?"
                             : currentLang === "en" ? "Hello! TINTINSPA is online to assist you via hotline or Zalo. How can we help you?"
                             : currentLang === "zh" ? "您好！TINTINSPA通过热线电话或Zalo为您提供在线服务。请问有什么可以帮您？"
                             : currentLang === "ja" ? "こんにちは！TINTINSPAはホットラインまたはZaloでオンライン相談を承っております。何かお手伝いできることはありますか？"
                             : "안녕하세요! TINTINSPA는 핫라인 또는 Zalo를 통해 온라인 상담을 제공합니다. 무엇을 도와드릴까요?";
            alert(welcomeMsg);
        });
    }
});

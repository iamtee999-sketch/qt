/**
 * Dữ liệu danh mục & thiết bị quan trắc môi trường
 * Tổng hợp từ dữ liệu công khai tại https://envimart.vn
 */
window.ENVIMART_DATA = {
  company: {
    name: 'Công ty Cổ phần Thương mại và Dịch vụ Envimart',
    shortName: 'ENVIMART JSC',
    taxCode: '0315273924',
    hotline: '028 7772 7979',
    hotlineTel: '+842877727979',
    consultPhone: '0945 293 292',
    consultTel: '+84945293292',
    emailSales: 'sales@envimart.vn',
    emailInfo: 'info@envimart.vn',
    website: 'https://envimart.vn',
    hqAddress: 'Tầng 14, Tòa nhà HM Town, 412 Nguyễn Thị Minh Khai, Phường Bàn Cờ, Quận 3, TP. Hồ Chí Minh',
    offices: [
      {
        title: 'Trụ sở chính — TP. Hồ Chí Minh',
        address: 'Tầng 14, Tòa nhà HM Town, 412 Nguyễn Thị Minh Khai, Phường Bàn Cờ, Quận 3, TP. Hồ Chí Minh',
        phone: '028 7772 7979'
      },
      {
        title: 'Văn phòng Bình Thạnh — TP. Hồ Chí Minh',
        address: '265 Nguyễn Gia Trí, Phường 25, Quận Bình Thạnh, TP. Hồ Chí Minh',
        phone: '028 7772 7979'
      },
      {
        title: 'Chi nhánh Hà Nội',
        address: 'Số 6, Ngõ 102 Khuất Duy Tiến, Quận Thanh Xuân, TP. Hà Nội',
        phone: '0945 293 292'
      },
      {
        title: 'Chi nhánh Đà Nẵng',
        address: '21/12 Lê Hồng Phong, Quận Hải Châu, TP. Đà Nẵng',
        phone: '028 7772 7979'
      }
    ]
  },

  categories: [
    {
      id: 'tram-quan-trac',
      name: 'Trạm quan trắc tự động',
      shortName: 'Trạm quan trắc',
      desc: 'Trạm quan trắc nước thải, khí thải CEMS, nước mặt và nước ngầm đáp ứng TT 10/2021 và TT 17/2021.'
    },
    {
      id: 'chat-luong-nuoc',
      name: 'Thiết bị đo chất lượng nước',
      shortName: 'Chất lượng nước',
      desc: 'Đầu đo online pH, TSS, COD, TOC, BOD, độ màu, NH4+, đa chỉ tiêu quang phổ không hóa chất.'
    },
    {
      id: 'khi-thai-khi-tuong',
      name: 'Khí thải & Khí tượng thủy văn',
      shortName: 'Khí thải & Khí tượng',
      desc: 'Máy phân tích khí thải cầm tay, gầu đo mưa, cảm biến nhiệt độ độ ẩm phục vụ quan trắc khí tượng.'
    },
    {
      id: 'luu-luong',
      name: 'Thiết bị đo lưu lượng',
      shortName: 'Đo lưu lượng',
      desc: 'Đồng hồ điện từ ống kín, lưu lượng siêu âm và bộ đo lưu lượng kênh hở cho trạm xả thải.'
    },
    {
      id: 'do-muc',
      name: 'Thiết bị đo mức (Level)',
      shortName: 'Đo mức nước',
      desc: 'Cảm biến áp lực thủy tĩnh giếng ngầm, cảm biến siêu âm đo mức bể và kênh hở độ chính xác cao.'
    },
    {
      id: 'lay-mau-datalogger',
      name: 'Lấy mẫu tự động & Datalogger',
      shortName: 'Lấy mẫu & Datalogger',
      desc: 'Tủ lấy mẫu nước thải tự động kết nối Datalogger lưu trữ và truyền dữ liệu về Sở TN&MT.'
    },
    {
      id: 'phong-thi-nghiem',
      name: 'Thiết bị phòng thí nghiệm',
      shortName: 'Phòng thí nghiệm',
      desc: 'Máy quang phổ UV-VIS, VIS để bàn và máy đo pH, độ đục, đa chỉ tiêu cầm tay phòng lab.'
    }
  ],

  brands: [
    { name: 'WTW / Xylem', origin: 'Đức' },
    { name: 'Endress+Hauser', origin: 'Thụy Sĩ' },
    { name: 'HORIBA / Tethys', origin: 'Nhật Bản / Pháp' },
    { name: 'S::CAN', origin: 'Áo' },
    { name: 'MJK / Xylem', origin: 'Đan Mạch' },
    { name: 'SEBA Hydrometrie', origin: 'Đức' },
    { name: 'MAXX', origin: 'Đức' },
    { name: 'Advantech', origin: 'Đài Loan' },
    { name: 'Global Water (GWI)', origin: 'Mỹ' },
    { name: 'ENERAC', origin: 'Mỹ' },
    { name: 'AQUAS', origin: 'Đài Loan' },
    { name: 'Inventia', origin: 'Ba Lan' }
  ],

  products: [
    {
      slug: 'tram-quan-trac-nuoc-thai-kcn-wtw',
      name: 'Trạm quan trắc nước thải Khu công nghiệp',
      category: 'tram-quan-trac',
      brand: 'WTW / Xylem Analytics',
      origin: 'Đức',
      model: 'WQM KCN WTW',
      sku: 'WQM-KCN-WTW',
      image: 'assets/img/products/wqm-kcn-wtw.jpg',
      featured: true,
      highlightSpec: 'TT 10/2021/TT-BTNMT · COD, TSS, pH, NH4+, Độ màu',
      summary: 'Hệ thống quan trắc nước thải tự động, liên tục cho khu công nghiệp và nhà máy sản xuất, tích hợp truyền dữ liệu trực tiếp về Sở TN&MT.',
      description: 'Cấu hình trọn gói sử dụng thiết bị phân tích chính hãng WTW (Đức), bao gồm cảm biến đo chất lượng nước online, lưu lượng đầu vào/đầu ra, thiết bị lấy mẫu tự động, camera giám sát và tủ Datalogger đáp ứng đầy đủ Điều 33 và Điều 34 Thông tư 10/2021/TT-BTNMT.',
      sourceUrl: 'https://envimart.vn/shop/product/wqm-kcn-wtw-tram-quan-trac-nuoc-thai-khu-cong-nghiep-2413',
      specs: [
        ['Hãng thiết bị chính', 'WTW / Xylem Analytics'],
        ['Xuất xứ', 'Đức'],
        ['Quy chuẩn áp dụng', 'Thông tư 10/2021/TT-BTNMT'],
        ['Thông số quan trắc', 'COD, TSS, pH, Nhiệt độ, NH4+, Độ màu, Lưu lượng vào/ra'],
        ['Hạng mục tích hợp', 'Tủ phân tích, Máy lấy mẫu tự động, Camera, Datalogger, UPS'],
        ['Truyền nhận dữ liệu', 'Truyền trực tiếp theo chuẩn Sở Tài nguyên & Môi trường']
      ]
    },
    {
      slug: 'tram-quan-trac-nuoc-thai-kdc-wtw',
      name: 'Trạm quan trắc nước thải Khu dân cư',
      category: 'tram-quan-trac',
      brand: 'WTW / Xylem Analytics',
      origin: 'Đức',
      model: 'WQM KDC WTW',
      sku: 'WQM-KDC-WTW',
      image: 'assets/img/products/wqm-kdc-wtw.jpg',
      featured: false,
      highlightSpec: 'TT 10/2021/TT-BTNMT · Trạm xả thải sinh hoạt',
      summary: 'Trạm quan trắc nước thải tự động thiết kế tối ưu cho khu đô thị, khu dân cư, bệnh viện và tòa nhà thương mại.',
      description: 'Trạm tích hợp đầy đủ cảm biến đo liên tục các thông số đặc trưng của nước thải sinh hoạt (pH, nhiệt độ, TSS, COD/BOD, Amoni), đồng hồ lưu lượng, bộ lấy mẫu tự động và tủ truyền nhận dữ liệu hoạt động ổn định dài hạn.',
      sourceUrl: 'https://envimart.vn/shop/product/wqm-kdc-wtw-tram-quan-trac-nuoc-thai-khu-dan-cu-2414',
      specs: [
        ['Model cấu hình', 'WQM KDC WTW'],
        ['Quy chuẩn áp dụng', 'Thông tư 10/2021/TT-BTNMT'],
        ['Ứng dụng', 'Khu dân cư, khu đô thị, bệnh viện, trung tâm thương mại'],
        ['Thông số cơ bản', 'pH, Nhiệt độ, TSS, COD, NH4+, Lưu lượng'],
        ['Tiện ích phụ trợ', 'Camera giám sát, máy lấy mẫu tự động, hệ thống báo cháy & UPS']
      ]
    },
    {
      slug: 'he-thong-phan-tich-khi-thai-cems-enda-5000',
      name: 'Hệ thống phân tích khí thải tự động CEMS ENDA 5000',
      category: 'tram-quan-trac',
      brand: 'HORIBA',
      origin: 'Nhật Bản',
      model: 'ENDA 5000',
      sku: 'ENDA-5000',
      image: 'assets/img/products/enda-5000.svg',
      featured: true,
      highlightSpec: 'NDIR · NOx, SO2, CO, CO2, O2 · Đáp ứng CEMS',
      summary: 'Hệ thống phân tích khí thải ống khói tự động, liên tục (CEMS) nguyên lý hồng ngoại không phân tán NDIR cho nhà máy công nghiệp và lò đốt.',
      description: 'HORIBA ENDA 5000 giám sát liên tục nồng độ khí phát thải tại ống khói nhà máy nhiệt điện, xi măng, thép, lò đốt rác và hóa chất. Hỗ trợ đo đồng thời nhiều thành phần khí với độ ổn định cao và đáp ứng nhanh.',
      sourceUrl: 'https://envimart.vn/shop/product/enda-5000-enda-5000-he-thong-phan-tich-khi-thai-tu-ong-cems-17522',
      specs: [
        ['Hãng sản xuất', 'HORIBA'],
        ['Model', 'ENDA 5000'],
        ['Nguyên lý đo', 'NDIR (Hấp thụ hồng ngoại không phân tán)'],
        ['Khí giám sát', 'NOx, SO2, CO, CO2, O2'],
        ['Thang đo tối đa', 'Đến 5000 mg/l hoặc 25% đối với CO2, O2'],
        ['Thời gian phản hồi', '60 giây (hoặc < 240 giây tùy cấu hình)']
      ]
    },
    {
      slug: 'tram-quan-trac-nuoc-ngam-tt17',
      name: 'Trạm quan trắc nước ngầm theo Thông tư 17/2021/TT-BTNMT',
      category: 'tram-quan-trac',
      brand: 'ENVIMART',
      origin: 'Tích hợp EU / G7',
      model: 'Groundwater Station',
      sku: 'GW-TT17',
      image: 'assets/img/products/groundwater-tt17.jpg',
      featured: true,
      highlightSpec: 'TT 17/2021 & NĐ 53/2024 · Mực nước & Lưu lượng',
      summary: 'Hệ thống giám sát khai thác, sử dụng tài nguyên nước dưới đất tự động, truyền dữ liệu về cơ quan quản lý theo quy định.',
      description: 'Trạm bao gồm cảm biến áp lực thủy tĩnh đo mực nước tĩnh/động tại giếng (sai số ≤ 1 cm), đồng hồ điện từ đo lưu lượng khai thác (sai số ≤ 5%), Datalogger truyền dữ liệu qua SIM 4G/Internet và tủ điện đồng bộ.',
      sourceUrl: 'https://envimart.vn/shop/product/groundwater-tram-quan-trac-nuoc-ngam-theo-thong-tu-17-2021-tt-btnmt-2227',
      specs: [
        ['Cơ sở pháp lý', 'Thông tư 17/2021/TT-BTNMT & Nghị định 53/2024/NĐ-CP'],
        ['Thông số giám sát', 'Mực nước tĩnh, mực nước động, lưu lượng tức thời & lưu lượng tổng'],
        ['Độ chính xác mực nước', 'Sai số không vượt quá 1 cm'],
        ['Độ chính xác lưu lượng', 'Sai số ≤ 5% theo quy định'],
        ['Truyền nhận dữ liệu', 'Datalogger kết nối 4G / Internet theo định dạng quy chuẩn']
      ]
    },
    {
      slug: 'dau-do-quang-pho-da-chi-tieu-spectro-lyser-v3',
      name: 'Đầu đo quang phổ đa chỉ tiêu spectro::lyser V3 cho nước mặt',
      category: 'chat-luong-nuoc',
      brand: 'S::CAN',
      origin: 'Áo',
      model: 'spectro::lyser V3',
      sku: 'SP3-V3',
      image: 'assets/img/products/spectro-lyser-v3.png',
      featured: true,
      highlightSpec: 'UV-Vis không hóa chất · COD, BOD, TSS, TOC, Màu',
      summary: 'Đầu đo quang phổ online thế hệ V3 đo đồng thời nhiều chỉ tiêu hữu cơ và chất rắn lơ lửng mà không cần thuốc thử hóa học.',
      description: 'Thiết bị chuyên dụng cho trạm quan trắc nước mặt, nước ngầm và nước thải sau xử lý. Thời gian đáp ứng nhanh 10 giây, độ chính xác ±2%, dải đo linh hoạt cho COD, BOD, TSS, TOC, độ màu và NTU/FTU.',
      sourceUrl: 'https://envimart.vn/shop/product/au-o-quang-pho-a-chi-tieu-spectro-lyser-v3-cho-nuoc-mat-s-can-9178',
      specs: [
        ['Hãng sản xuất', 'S::CAN'],
        ['Xuất xứ', 'Áo'],
        ['Model', 'spectro::lyser V3'],
        ['Chỉ tiêu đo', 'TSS + COD + BOD + Color hoặc TSS + TOC + BOD + Color / NTU / PAH'],
        ['Thang đo COD / BOD / TSS', 'COD 0–500 mg/l; BOD 0–300 mg/l; TSS 0–600 mg/l (hoặc tùy chọn)'],
        ['Độ chính xác / Phân giải', '±2% / 0.1'],
        ['Thời gian đáp ứng', '10 giây'],
        ['Chiều dài cáp tiêu chuẩn', '7,5 mét']
      ]
    },
    {
      slug: 'dau-do-tss-online-visolid-700-iq-sw-wtw',
      name: 'Đầu dò TSS online chống ăn mòn ViSolid 700 IQ SW',
      category: 'chat-luong-nuoc',
      brand: 'WTW / Xylem Analytics',
      origin: 'Đức',
      model: 'ViSolid 700 IQ SW',
      sku: 'VISOLID-700-IQ-SW',
      image: 'assets/img/products/visolid-700-iq-sw.jpg',
      featured: true,
      highlightSpec: 'Quang học tán xạ · Tự làm sạch siêu âm · Sapphire',
      summary: 'Cảm biến đo tổng chất rắn lơ lửng (TSS) online chống ăn mòn cho môi trường nước thải khắc nghiệt, tích hợp làm sạch bằng sóng siêu âm.',
      description: 'ViSolid 700 IQ SW của WTW (Đức) sử dụng cửa sổ quang học bằng sapphire chống trầy xước, tích hợp tính năng kiểm tra cảm biến (Sensor Check) phát hiện bám bẩn và tự động làm sạch siêu âm giúp vận hành bền bỉ.',
      sourceUrl: 'https://envimart.vn/shop/product/visolid-700-iq-sw-au-do-tss-online-chong-an-mon-visolid-700-iq-sw-hang-wtw-uc-2648',
      specs: [
        ['Hãng sản xuất', 'WTW / Xylem Analytics'],
        ['Xuất xứ', 'Đức'],
        ['Nguyên lý đo', 'Quang học tán xạ ánh sáng'],
        ['Dải đo', '0 – 4000 mg/l (tùy chọn lên đến 1000 g/l)'],
        ['Sai số / Độ phân giải', '±5% / 0.1'],
        ['Tự động làm sạch', 'Sóng siêu âm tích hợp + cửa sổ sapphire chống xước'],
        ['Thời gian đáp ứng', '10 giây'],
        ['Bảo hành', '12 tháng']
      ]
    },
    {
      slug: 'thiet-bi-do-ph-online-mjk-phix-compact',
      name: 'Thiết bị đo pH online gắn trên đường ống pHix Compact',
      category: 'chat-luong-nuoc',
      brand: 'MJK / Xylem Analytics',
      origin: 'Đan Mạch',
      model: 'pHix® Compact',
      sku: 'PH-COMPACT-MJK',
      image: 'assets/img/products/phix-compact.jpg',
      featured: false,
      highlightSpec: '0–14 pH · Sai số ±0.01 pH · Gắn đường ống',
      summary: 'Bộ cảm biến đo pH/ORP trực tuyến thiết kế gọn lắp trực tiếp trên đường ống công nghệ và hệ thống xử lý nước thải.',
      description: 'Cảm biến pHix Compact của hãng MJK (Đan Mạch) cung cấp phép đo pH ổn định trong dải 0–14 pH với độ phân giải 0.01 pH, thời gian đáp ứng nhanh dưới 60 giây (95%) và cáp kết nối dài 6 mét.',
      sourceUrl: 'https://envimart.vn/shop/product/ph-compact-thiet-bi-o-ph-online-gan-tren-uong-ong-2185',
      specs: [
        ['Hãng sản xuất', 'MJK / Xylem Analytics'],
        ['Xuất xứ', 'Đan Mạch'],
        ['Model', 'pHix® Compact'],
        ['Thang đo', '0 – 14 pH'],
        ['Độ chính xác / Phân giải', '±0,01 pH / 0,01'],
        ['Thời gian đáp ứng', '95% trong < 60 giây'],
        ['Chiều dài cáp', '6 mét']
      ]
    },
    {
      slug: 'thiet-bi-quan-trac-tss-online-aquas-smr12',
      name: 'Thiết bị quan trắc TSS online nước thải AQUAS SMR12',
      category: 'chat-luong-nuoc',
      brand: 'AQUAS',
      origin: 'Đài Loan',
      model: 'SMR12',
      sku: 'SMR12',
      image: 'assets/img/products/smr12-tss.png',
      featured: false,
      highlightSpec: '0–2000 mg/l (tùy chọn 20.000) · IP68 · SS316L',
      summary: 'Cảm biến TSS dạng nhúng chìm đo quang học trực tiếp không dùng hóa chất, có cơ cấu tự làm sạch cửa sổ đo.',
      description: 'AQUAS SMR12 được thiết kế với vỏ thép không gỉ SS316L hoặc POM đạt chuẩn IP68, thời gian phản hồi chỉ 3 giây, độ phân giải 0.001 mg/l, phù hợp lắp đặt trong bể xử lý nước thải và kênh xả.',
      sourceUrl: 'https://envimart.vn/shop/product/smr12-thiet-bi-quan-trac-tss-online-nuoc-thai-9020',
      specs: [
        ['Hãng sản xuất', 'AQUAS'],
        ['Xuất xứ', 'Đài Loan'],
        ['Nguyên lý đo', 'Quang học, nhúng chìm trực tiếp không hóa chất'],
        ['Thang đo', '0 – 2000 mg/l (tùy chọn đến 20.000 mg/l)'],
        ['Độ phân giải / Sai số', '0.001 mg/l / ±(3–5)%'],
        ['Thời gian đáp ứng', '3 giây'],
        ['Vật liệu / Cấp bảo vệ', 'SS316L hoặc POM · IP68'],
        ['Cáp kết nối', '5 mét']
      ]
    },
    {
      slug: 'module-xenon-do-do-mau-online-uv300-horiba-tethys',
      name: 'Module Xenon đo độ màu online UV300 Horiba/Tethys',
      category: 'chat-luong-nuoc',
      brand: 'HORIBA / Tethys',
      origin: 'Pháp',
      model: 'UV300 Color Module',
      sku: 'CO-H',
      image: 'assets/img/products/uv300-color.png',
      featured: false,
      highlightSpec: '0–100 / 0–1000 Pt-Co · Gắn trong máy UV300',
      summary: 'Module đo độ màu nước thải trực tuyến sử dụng đèn Xenon lắp trong máy phân tích UV300 của Horiba/Tethys.',
      description: 'Chuyên đo chỉ tiêu độ màu (Pt-Co) online cho nước thải dệt nhuộm, giấy, thực phẩm và khu công nghiệp. Hoạt động ổn định lâu dài cùng hệ phân tích UV300 của Tethys (Pháp).',
      sourceUrl: 'https://envimart.vn/shop/product/module-xenon-o-o-mau-online-uv300-horiba-tethys-2038',
      specs: [
        ['Hãng sản xuất', 'Horiba / Tethys'],
        ['Xuất xứ', 'Pháp'],
        ['Model tương thích', 'UV300'],
        ['Mã hàng', 'CO-H'],
        ['Thang đo', '0 – 100 Pt-Co hoặc 0 – 1000 Pt-Co (tùy chọn)']
      ]
    },
    {
      slug: 'dau-do-da-chi-tieu-seba-mps-d8',
      name: 'Đầu đo đa chỉ tiêu MPS-D8 SEBA (8 cảm biến / 13 thông số)',
      category: 'chat-luong-nuoc',
      brand: 'SEBA Hydrometrie',
      origin: 'Đức',
      model: 'MPS-D8 / Qualilog8',
      sku: 'MPS-D8',
      image: 'assets/img/products/mps-d8-seba.svg',
      featured: false,
      highlightSpec: '8 cảm biến · Modbus RTU · Inox 1.4404 · IP68',
      summary: 'Đầu dò đa thông số vỏ thép không gỉ 1.4404 tích hợp tối đa 8 cảm biến đo mực nước, nhiệt độ, EC, pH, ORP, DO và độ đục.',
      description: 'SEBA MPS-D8 cho phép lắp ráp linh hoạt các cảm biến dạng cắm rút, giao tiếp chuẩn Modbus RTU và cấp bảo vệ IP68, lý tưởng cho quan trắc nước mặt, nước ngầm và hồ chứa.',
      sourceUrl: 'https://envimart.vn/shop/product/mps-d8-seba-multi-para-probe-8-sensor-13-parameters-16775',
      specs: [
        ['Hãng sản xuất', 'SEBA Hydrometrie'],
        ['Xuất xứ', 'Đức'],
        ['Thông số hỗ trợ', 'Mực nước, Nhiệt độ, Độ dẫn (EC), pH, ORP, Oxy hòa tan (DO), Độ đục...'],
        ['Truyền thông', 'Modbus RTU'],
        ['Nguồn cấp', '4–15 VDC (hoặc 8–15 VDC với cảm biến quang học)'],
        ['Vật liệu / Cấp bảo vệ', 'Thép không gỉ 1.4404 · IP68']
      ]
    },
    {
      slug: 'thiet-bi-do-khi-thai-cam-tay-enerac-700-av',
      name: 'Thiết bị đo khí thải dạng cầm tay ENERAC 700 AV',
      category: 'khi-thai-khi-tuong',
      brand: 'ENERAC',
      origin: 'Mỹ',
      model: 'ENERAC 700 AV',
      sku: 'ENERAC-700-AV',
      image: 'assets/img/products/enerac-700-av.jpg',
      featured: false,
      highlightSpec: 'Đo cùng lúc 5 chỉ tiêu · O2, CO, CO2, NOx, SO2',
      summary: 'Máy phân tích khí thải cầm tay sản xuất tại Mỹ đo đồng thời nhiều khí đốt và khí thải hiện trường.',
      description: 'ENERAC 700 AV hỗ trợ đo O2, CO, CO2, NO, NO2, NOx, SO2 và khói thải, trang bị màn hình hiển thị kép có đèn nền 128×64 pixel, ống trích mẫu tiêu chuẩn 9 inch và bảo hành 18 tháng.',
      sourceUrl: 'https://envimart.vn/shop/product/enerac-700-av-thiet-bi-o-khi-thai-dang-cam-tay-enerac-700-av-2469',
      specs: [
        ['Hãng sản xuất', 'ENERAC'],
        ['Xuất xứ', 'Mỹ (USA)'],
        ['Khí đo lường', 'O2, CO, CO2, NO, NO2, NOx, SO2'],
        ['Màn hình', 'Dual display 128 × 64 pixel có đèn nền'],
        ['Kích thước / Trọng lượng', '5.75" W × 9.75" H × 3.25" D · 6 lbs'],
        ['Bảo hành', '18 tháng']
      ]
    },
    {
      slug: 'gau-do-mua-rg600m-global-water',
      name: 'Gầu đo mưa RG600M hãng Global Water',
      category: 'khi-thai-khi-tuong',
      brand: 'Global Water (GWI)',
      origin: 'Mỹ',
      model: 'RG600M',
      sku: 'EK0200-GWI',
      image: 'assets/img/products/rg600m-gwi.jpg',
      featured: false,
      highlightSpec: 'Độ phân giải 0.2 mm · Sai số 1% · Cáp 7.6 m',
      summary: 'Cảm biến đo lượng mưa kiểu gầu lật phục vụ trạm khí tượng thủy văn, cảnh báo ngập lụt và quản lý hồ chứa.',
      description: 'Gầu đo mưa RG600M thuộc dòng thiết bị thủy văn Global Water / Xylem Analytics (Mỹ), độ phân giải 0.2 mm (0.01 inch), độ chính xác 1% tại 25.4 mm/giờ, dải nhiệt độ làm việc 0 đến +51 °C.',
      sourceUrl: 'https://envimart.vn/shop/product/ek0200-gwi-gau-o-mua-rg600m-hang-global-water-12551',
      specs: [
        ['Hãng sản xuất', 'Global Water / Xylem Analytics'],
        ['Xuất xứ', 'Mỹ'],
        ['Model', 'RG600M'],
        ['Độ phân giải', '0.2 mm (0.01 inch)'],
        ['Độ chính xác', '1% tại 25.4 mm/giờ (1 inch/hr)'],
        ['Nhiệt độ hoạt động', '0 °C đến +51 °C'],
        ['Cáp kết nối / Kích thước', '7.6 m (2 lõi) · 26 × 20 cm · 3.6 kg']
      ]
    },
    {
      slug: 'dong-ho-do-nhiet-do-do-am-proskit-nt-312',
      name: 'Đồng hồ đo nhiệt độ, độ ẩm Proskit NT-312',
      category: 'khi-thai-khi-tuong',
      brand: 'PROSKIT',
      origin: 'Trung Quốc',
      model: 'NT-312',
      sku: 'PROSKIT-NT-312',
      image: 'assets/img/products/nt-312.svg',
      featured: false,
      highlightSpec: 'Giám sát nhiệt độ & độ ẩm nhà trạm quan trắc',
      summary: 'Đồng hồ hiển thị nhiệt độ và độ ẩm dùng theo dõi điều kiện môi trường bên trong nhà trạm quan trắc tự động và phòng lab.',
      description: 'Hạng mục phụ trợ phổ biến trong nhà trạm quan trắc nước thải/khí thải tự động nhằm đảm bảo nhiệt độ, độ ẩm tủ phân tích và hệ thống điện luôn nằm trong ngưỡng vận hành cho phép.',
      sourceUrl: 'https://envimart.vn/shop/product/proskit-nt-312-proskit-nt-312-ong-ho-o-nhiet-o-o-am-2617',
      specs: [
        ['Hãng sản xuất', 'PROSKIT'],
        ['Model', 'NT-312'],
        ['Chức năng', 'Đo và hiển thị nhiệt độ, độ ẩm môi trường'],
        ['Ứng dụng', 'Nhà trạm quan trắc tự động, phòng thí nghiệm, tủ thiết bị']
      ]
    },
    {
      slug: 'dong-ho-dien-tu-do-luu-luong-mjk-magflux-7200-dn200',
      name: 'Đồng hồ điện từ đo lưu lượng nước MJK MagFlux 7200 DN200',
      category: 'luu-luong',
      brand: 'MJK / Xylem Analytics',
      origin: 'Đan Mạch',
      model: 'MagFlux 7200',
      sku: 'MagFlux-7200-DN200',
      image: 'assets/img/products/magflux-7200-dn200.jpg',
      featured: true,
      highlightSpec: 'Đo lưu lượng điện từ · DN200 · Kết nối Datalogger',
      summary: 'Đồng hồ đo lưu lượng điện từ chuyên dùng cho đường ống kín nước cấp, nước thải khu công nghiệp và trạm bơm.',
      description: 'MJK MagFlux 7200 (Đan Mạch) đo chính xác lưu lượng tức thời và lưu lượng tổng, xuất tín hiệu chuẩn dễ dàng kết nối với Datalogger truyền số liệu quan trắc tự động về cơ quan quản lý.',
      sourceUrl: 'https://envimart.vn/shop/product/magflux-7200-dn200-ong-ho-ien-tu-o-luu-luong-nuoc-hang-mjk-dn200-2274',
      specs: [
        ['Hãng sản xuất', 'MJK / Xylem Analytics'],
        ['Xuất xứ', 'Đan Mạch'],
        ['Model', 'MagFlux 7200'],
        ['Kích cỡ tiêu biểu', 'DN200 (có đầy đủ các kích cỡ từ DN50 trở lên)'],
        ['Nguyên lý đo', 'Cảm ứng điện từ trong ống kín'],
        ['Ứng dụng', 'Quan trắc lưu lượng nước thải đầu vào/đầu ra, nước ngầm, nước cấp']
      ]
    },
    {
      slug: 'dong-ho-dien-tu-endress-hauser-promag-l-800-dn100',
      name: 'Đồng hồ điện từ DN100 Endress+Hauser Promag L 800',
      category: 'luu-luong',
      brand: 'Endress+Hauser',
      origin: 'Thụy Sĩ',
      model: 'Promag L 800',
      sku: 'PROMAG-L800-DN100',
      image: 'assets/img/products/promag-l-800-dn100.jpg',
      featured: false,
      highlightSpec: 'Sai số 0.5% · Modbus RS485 · IP66/67 · Điện cực 316L',
      summary: 'Đồng hồ lưu lượng điện từ chuẩn công nghiệp cấp nguồn AC/DC hoặc pin Lithium, truyền thông Modbus RS485 và ứng dụng SmartBlue.',
      description: 'Endress+Hauser Promag L 800 DN100 trang bị mặt bích cố định ASME B16.5, lớp lót cao su cứng, điện cực inox 1.4435/316L, sai số hiệu chuẩn 0.5% và vỏ bảo vệ IP66/67 phù hợp lắp đặt ngoài trời hoặc hố van.',
      sourceUrl: 'https://envimart.vn/shop/product/ong-ho-ien-tu-dn100-endress-hauser-promag-l-800-9270',
      specs: [
        ['Hãng sản xuất', 'Endress+Hauser'],
        ['Model', 'Promag L 800 (DN100)'],
        ['Độ chính xác hiệu chuẩn', '0.5%'],
        ['Truyền thông / Ngõ ra', 'Modbus RS485, 3× ngõ ra xung/switch, 1× ngõ vào trạng thái'],
        ['Nguồn cấp', '100–240 VAC / 19–30 VDC hoặc Pin Lithium'],
        ['Điện cực / Lớp lót', 'Inox 1.4435 (316L) / Cao su cứng (Hard rubber)'],
        ['Cấp bảo vệ / Hiển thị', 'IP66/67 (Type 4X) · Màn hình LCD 2.40" & SmartBlue']
      ]
    },
    {
      slug: 'thiet-bi-do-luu-luong-kenh-ho-mjk-flow-converter-713',
      name: 'Thiết bị đo lưu lượng kênh hở MJK Flow Converter 713',
      category: 'luu-luong',
      brand: 'MJK / Xylem Analytics',
      origin: 'Đan Mạch',
      model: 'Shuttle / Flow Converter 713',
      sku: 'FLOW-CONVERTER-713',
      image: 'assets/img/products/flow-converter-713.jpg',
      featured: false,
      highlightSpec: 'Đo lưu lượng kênh hở · Kết hợp đập tràn / máng Parshall',
      summary: 'Bộ chuyển đổi và tính toán lưu lượng kênh hở không tiếp xúc cho tuyến mương xả thải nhà máy và khu công nghiệp.',
      description: 'Thiết bị kết hợp cảm biến mức siêu âm và công thức thủy lực tích hợp (máng Parshall, đập chữ V, đập chữ nhật) để tính chính xác lưu lượng tức thời và lưu lượng cộng dồn tại cửa xả kênh hở.',
      sourceUrl: 'https://envimart.vn/shop/product/flow-converter-713-thiet-bi-o-luu-luong-kenh-ho-mjk-2170',
      specs: [
        ['Hãng sản xuất', 'MJK / Xylem Analytics'],
        ['Xuất xứ', 'Đan Mạch'],
        ['Mã hàng', 'Flow Converter 713'],
        ['Ứng dụng', 'Đo lưu lượng nước thải kênh hở, mương xả, máng Parshall']
      ]
    },
    {
      slug: 'dau-do-muc-nuoc-nhiet-do-seba-dst-22',
      name: 'Đầu dò mực nước, nhiệt độ SEBA DST 22 (±0.05%)',
      category: 'do-muc',
      brand: 'SEBA Hydrometrie',
      origin: 'Đức',
      model: 'DST 22',
      sku: 'DST-22',
      image: 'assets/img/products/dst-22-seba.svg',
      featured: true,
      highlightSpec: 'Sai số ±0.05% (≤1 cm TT 17/2021) · Modbus RS485 · IP68',
      summary: 'Cảm biến áp lực thủy tĩnh độ chính xác cao đo mực nước tĩnh, mực nước động và nhiệt độ cho giếng khoan nước ngầm.',
      description: 'SEBA DST 22 (Đức) chế tạo từ thép không gỉ V4A 1.4404 đường kính nhỏ 22 mm dễ thả vào ống quan trắc giếng khoan. Sai số mực nước ±0.05% đảm bảo yêu cầu sai số ≤ 1 cm theo Thông tư 17/2021/TT-BTNMT.',
      sourceUrl: 'https://envimart.vn/shop/product/dst-22-seba-au-do-muc-nuoc-nhiet-o-0-05-16299',
      specs: [
        ['Hãng sản xuất', 'SEBA Hydrometrie'],
        ['Xuất xứ', 'Đức'],
        ['Nguyên lý đo', 'Áp lực thủy tĩnh'],
        ['Thang đo mực nước', '10 m / 20 m / 30 m / 50 m (tối đa đến 300 m)'],
        ['Thang đo nhiệt độ', '-5 °C đến +60 °C (sai số ±0.1 °C)'],
        ['Độ chính xác mực nước', '±0.05% (đảm bảo ≤ 1 cm theo TT 17/2021/TT-BTNMT)'],
        ['Ngõ ra / Giao tiếp', 'Analog hoặc Digital Modbus RS485'],
        ['Vật liệu / Kích thước / IP', 'Inox 1.4404 · Ø 22 × 182 mm · IP68 · Cáp 25 m (tùy chọn)']
      ]
    },
    {
      slug: 'thiet-bi-do-muc-sieu-am-mjk-shuttle-15m',
      name: 'Thiết bị đo mức dạng siêu âm MJK Shuttle 15 mét',
      category: 'do-muc',
      brand: 'MJK / Xylem Analytics',
      origin: 'Đan Mạch',
      model: 'Shuttle',
      sku: '201215-Shutt-Level',
      image: 'assets/img/products/shuttle-15m.jpg',
      featured: false,
      highlightSpec: 'Siêu âm không tiếp xúc · Thang đo 15 m',
      summary: 'Cảm biến đo mức chất lỏng bằng sóng siêu âm không tiếp xúc, thích hợp cho bể nước thải, hố thu, sông và kênh hở.',
      description: 'MJK Shuttle 201215 (Đan Mạch) đo mức nước liên tục đến 15 mét mà không cần tiếp xúc trực tiếp với môi chất ăn mòn hoặc nhiều cặn bùn, giảm thiểu công tác bảo trì.',
      sourceUrl: 'https://envimart.vn/shop/product/201215-shutt-level-thiet-bi-o-muc-dang-sieu-am-15-met-2536',
      specs: [
        ['Hãng sản xuất', 'MJK / Xylem Analytics'],
        ['Xuất xứ', 'Đan Mạch'],
        ['Model / Mã hàng', 'Shuttle / 201215 Shutt Level'],
        ['Nguyên lý đo', 'Siêu âm không tiếp xúc'],
        ['Thang đo', 'Đến 15 mét']
      ]
    },
    {
      slug: 'dau-do-muc-nuoc-ap-suat-mjk-expert-1400',
      name: 'Đầu dò mức nước dạng áp suất MJK Expert 1400 (100 m)',
      category: 'do-muc',
      brand: 'MJK / Xylem Analytics',
      origin: 'Đan Mạch',
      model: 'Expert 1400',
      sku: 'Expert-1400-203917',
      image: 'assets/img/products/expert-1400.jpg',
      featured: false,
      highlightSpec: 'Áp lực thủy tĩnh · Tùy chọn 30 m / 50 m / 100 m / 300 m',
      summary: 'Đầu dò áp suất thả chìm đo mực nước sâu cho giếng khoan công nghiệp, trạm bơm và hồ chứa thủy điện.',
      description: 'Dòng MJK Expert 1400 có đa dạng thang đo (30 m, 50 m, 100 m, 300 m) phù hợp với biên độ dao động mực nước tĩnh và mực nước động tại nhiều tầng chứa nước ngầm khác nhau.',
      sourceUrl: 'https://envimart.vn/shop/product/expert-1400-203917-au-do-muc-nuoc-dang-ap-suat-100-met-2549',
      specs: [
        ['Hãng sản xuất', 'MJK / Xylem Analytics'],
        ['Xuất xứ', 'Đan Mạch'],
        ['Model', 'Expert 1400'],
        ['Thang đo khả dụng', '30 m / 50 m / 100 m / 300 m'],
        ['Nguyên lý đo', 'Áp lực thủy tĩnh thả chìm']
      ]
    },
    {
      slug: 'thiet-bi-do-muc-nuoc-gieng-ngam-aquas-smr02-100',
      name: 'Thiết bị đo mực nước giếng ngầm AQUAS SMR02 (100 m)',
      category: 'do-muc',
      brand: 'AQUAS',
      origin: 'Đài Loan',
      model: 'SMR02',
      sku: 'SMR02-100',
      image: 'assets/img/products/smr02-100.png',
      featured: false,
      highlightSpec: 'Thang đo 10 m / 30 m / 100 m · Giải pháp kinh tế',
      summary: 'Cảm biến thả chìm đo mực nước giếng khoan ngầm với các phiên bản thang đo 10 m, 30 m và 100 m.',
      description: 'AQUAS SMR02 mang lại giải pháp giám sát mực nước giếng khai thác nước dưới đất với chi phí đầu tư hợp lý, dễ dàng tích hợp vào tủ Datalogger theo Thông tư 17/2021/TT-BTNMT.',
      sourceUrl: 'https://envimart.vn/shop/product/smr02-100-thiet-bi-o-muc-nuoc-gieng-ngam-100-met-15570',
      specs: [
        ['Hãng sản xuất', 'AQUAS'],
        ['Xuất xứ', 'Đài Loan'],
        ['Mã hàng', 'SMR02 100 (có thêm phiên bản 10 m, 30 m)'],
        ['Ứng dụng', 'Giám sát mực nước tĩnh và mực nước động giếng khoan ngầm']
      ]
    },
    {
      slug: 'may-lay-mau-nuoc-thai-tu-dong-maxx-sp5b',
      name: 'Máy lấy mẫu nước thải tự động MAXX SP5B',
      category: 'lay-mau-datalogger',
      brand: 'MAXX',
      origin: 'Đức',
      model: 'SP5B Autosampler',
      sku: 'SP5B-Autosampler',
      image: 'assets/img/products/maxx-sp5b.jpg',
      featured: true,
      highlightSpec: 'Lấy mẫu bảo quản lạnh · Nhận lệnh từ Datalogger',
      summary: 'Tủ lấy mẫu nước thải tự động cố định hãng MAXX (Đức) đáp ứng yêu cầu lưu mẫu định kỳ và lưu mẫu tự động khi vượt ngưỡng.',
      description: 'MAXX SP5B được lắp đặt rộng rãi trong các trạm quan trắc nước thải tự động tại Việt Nam. Hỗ trợ kết nối tín hiệu điều khiển trực tiếp từ Datalogger để lấy mẫu từ xa hoặc tự động kích hoạt khi chỉ tiêu vượt quy chuẩn.',
      sourceUrl: 'https://envimart.vn/shop/product/sp5b-autosampler-may-lay-mau-nuoc-thai-tu-ong-maxx-2043',
      specs: [
        ['Hãng sản xuất', 'MAXX'],
        ['Xuất xứ', 'Đức'],
        ['Model', 'SP5B Autosampler'],
        ['Chức năng', 'Lấy mẫu theo thời gian, theo lưu lượng hoặc tín hiệu vượt ngưỡng từ Datalogger'],
        ['Ứng dụng', 'Trạm quan trắc nước thải tự động theo Thông tư 10/2021/TT-BTNMT']
      ]
    },
    {
      slug: 'may-lay-mau-nuoc-thai-tu-dong-endress-hauser-csf28',
      name: 'Máy lấy mẫu nước thải tự động Liquistation CSF28',
      category: 'lay-mau-datalogger',
      brand: 'Endress+Hauser',
      origin: 'Thụy Sĩ',
      model: 'Liquistation CSF28',
      sku: 'CSF28-AA22B4GA1+LA',
      image: 'assets/img/products/csf28-eh.jpg',
      featured: false,
      highlightSpec: 'Endress+Hauser · Đồng bộ nền tảng Liquiline',
      summary: 'Thiết bị lấy mẫu nước tự động công nghiệp cho trạm quan trắc nước thải và nước mặt từ Endress+Hauser.',
      description: 'Liquistation CSF28 đảm bảo lấy mẫu chính xác, bảo quản mẫu ổn định và dễ dàng tích hợp vào hệ thống điều khiển Liquiline và Datalogger trung tâm của trạm quan trắc.',
      sourceUrl: 'https://envimart.vn/shop/product/csf28-aa22b4ga1-la-may-lay-mau-nuoc-thai-tu-ong-csf28-endress-hauser-14736',
      specs: [
        ['Hãng sản xuất', 'Endress+Hauser'],
        ['Model', 'Liquistation CSF28'],
        ['Mã hàng', 'CSF28-AA22B4GA1+LA'],
        ['Ứng dụng', 'Lấy và lưu mẫu nước tự động cho trạm quan trắc nước thải, nước mặt']
      ]
    },
    {
      slug: 'datalogger-advantech-adam-3600',
      name: 'Datalogger lưu trữ và truyền nhận dữ liệu Advantech ADAM-3600',
      category: 'lay-mau-datalogger',
      brand: 'Advantech',
      origin: 'Đài Loan',
      model: 'ADAM-3600',
      sku: 'ADAM-3600-C2GL1A1E',
      image: 'assets/img/products/adam-3600.jpg',
      featured: false,
      highlightSpec: 'RTU / Datalogger công nghiệp · Truyền dữ liệu Sở TN&MT',
      summary: 'Thiết bị thu thập, lưu trữ nội bộ và truyền dữ liệu quan trắc tự động chuẩn công nghiệp từ Advantech.',
      description: 'Advantech ADAM-3600 tiếp nhận đa dạng tín hiệu Analog (4–20 mA) và Digital (Modbus RTU/TCP) từ các cảm biến quan trắc, đóng gói và truyền dữ liệu liên tục về phần mềm giám sát và Sở Tài nguyên & Môi trường.',
      sourceUrl: 'https://envimart.vn/shop/product/adam-3600-c2gl1a1e-advantech-datalogger-luu-tru-va-truyen-nhan-du-lieu-16223',
      specs: [
        ['Hãng sản xuất', 'Advantech'],
        ['Model / Mã hàng', 'ADAM-3600-C2GL1A1E'],
        ['Chức năng', 'Thu thập, lưu trữ và truyền dữ liệu quan trắc tự động'],
        ['Hỗ trợ tín hiệu', 'Analog 4–20 mA, Modbus RS485 / TCP, điều khiển lấy mẫu']
      ]
    },
    {
      slug: 'datalogger-quan-trac-envidata-2101',
      name: 'ENVIDATA-2101 Datalogger truyền nhận dữ liệu quan trắc',
      category: 'lay-mau-datalogger',
      brand: 'Inventia',
      origin: 'Ba Lan',
      model: 'ENVIDATA-2101',
      sku: 'ENVIDATA-2101',
      image: 'assets/img/products/envidata-2101.jpg',
      featured: true,
      highlightSpec: 'Chuyên dụng TT 10/2021 & TT 17/2021 · FTP / 4G',
      summary: 'Bộ Datalogger chuyên biệt cho trạm quan trắc nước thải, khí thải và nước ngầm tại Việt Nam, truyền file đúng cấu trúc quy định.',
      description: 'ENVIDATA-2101 hỗ trợ nhận tín hiệu trạng thái thiết bị (Đo/Hiệu chuẩn/Lỗi), xuất file dữ liệu truyền trực tiếp qua FTP/Internet hoặc SIM 4G về máy chủ Sở TN&MT và đồng bộ phần mềm quản lý.',
      sourceUrl: 'https://envimart.vn/shop/product/envidata-2101-datalogger-truyen-nhan-du-lieu-quan-trac-17034',
      specs: [
        ['Hãng phần cứng', 'Inventia'],
        ['Model', 'ENVIDATA-2101'],
        ['Tuân thủ', 'Thông tư 10/2021/TT-BTNMT & Thông tư 17/2021/TT-BTNMT'],
        ['Kết nối truyền nhận', 'Internet cáp quang / SIM 4G, giao thức FTP theo quy chuẩn']
      ]
    },
    {
      slug: 'may-quang-pho-photolab-7600-uv-vis-wtw',
      name: 'Máy quang phổ đo chất lượng nước đa chỉ tiêu photoLab 7600 UV-VIS',
      category: 'phong-thi-nghiem',
      brand: 'WTW / Xylem Analytics',
      origin: 'Đức',
      model: 'photoLab® 7600 UV-VIS',
      sku: 'photoLab-7600-UV-VIS',
      image: 'assets/img/products/photolab-7600.jpg',
      featured: true,
      highlightSpec: '190–1100 nm · Xenon Flash · OptRF đo COD/NO3 không thuốc thử',
      summary: 'Máy quang phổ UV-VIS phòng thí nghiệm tích hợp công nghệ OptRF đo quang học COD, Nitrate, Nitrite không cần hóa chất.',
      description: 'WTW photoLab 7600 UV-VIS (Đức) sở hữu dải bước sóng rộng 190–1100 nm, đèn Xenon Flash bền bỉ, tốc độ quét phổ 700–2000 nm/phút và tự động nhận diện cuvette mã vạch phục vụ kiểm nghiệm và đối chứng số liệu trạm quan trắc.',
      sourceUrl: 'https://envimart.vn/shop/product/photolab-7600-uv-vis-may-o-chat-luong-nuoc-a-chi-tieu-uv-vis-2459',
      specs: [
        ['Hãng sản xuất', 'WTW / Xylem Analytics'],
        ['Xuất xứ', 'Đức'],
        ['Model', 'photoLab® 7600 UV-VIS'],
        ['Thang bước sóng', '190 – 1100 nm'],
        ['Nguồn đèn', 'Xenon Flash'],
        ['Công nghệ đặc biệt', 'OptRF: đo COD, Nitrate, Nitrite không dùng hóa chất ở vùng UV'],
        ['Tốc độ quét phổ', '700 – 2000 nm/phút (bước quét 1, 2, 5, 10 nm)'],
        ['Nhận diện cuvette', 'Tự động đọc mã vạch cuvette tròn và vuông']
      ]
    },
    {
      slug: 'may-do-chat-luong-nuoc-photolab-7100-vis-wtw',
      name: 'Máy đo chất lượng nước đa chỉ tiêu photoLab 7100 VIS',
      category: 'phong-thi-nghiem',
      brand: 'WTW / Xylem Analytics',
      origin: 'Đức',
      model: 'photoLab® 7100 VIS',
      sku: 'photoLab-7100-VIS',
      image: 'assets/img/products/photolab-7100.jpg',
      featured: false,
      highlightSpec: 'Quang phổ VIS phòng lab · Nhận diện cuvette tự động',
      summary: 'Máy quang phổ vùng khả kiến (VIS) để bàn cho phòng thí nghiệm phân tích nước cấp, nước thải và nghiên cứu môi trường.',
      description: 'WTW photoLab 7100 VIS cung cấp hơn hàng trăm phương pháp phân tích nước cài đặt sẵn, tự động nhận dạng cuvette mã vạch giúp rút ngắn thời gian thao tác và hạn chế sai số phân tích.',
      sourceUrl: 'https://envimart.vn/shop/product/photolab-7100-vis-may-o-chat-luong-nuoc-a-chi-tieu-vis-2570',
      specs: [
        ['Hãng sản xuất', 'WTW / Xylem Analytics'],
        ['Xuất xứ', 'Đức'],
        ['Model', 'photoLab® 7100 VIS'],
        ['Ứng dụng', 'Phân tích đa chỉ tiêu nước thải, nước cấp tại phòng thí nghiệm']
      ]
    },
    {
      slug: 'may-do-ph-do-duc-cam-tay-photoflex-turb-wtw',
      name: 'Máy đo pH, độ đục cầm tay pHotoFlex Turb',
      category: 'phong-thi-nghiem',
      brand: 'WTW / Xylem Analytics',
      origin: 'Đức',
      model: 'pHotoFlex® Turb',
      sku: 'pHotoFlex-Turb',
      image: 'assets/img/products/photoflex-turb.jpg',
      featured: false,
      highlightSpec: 'Quang phổ LED + pH (0–16) + Độ đục (0–1100 NTU)',
      summary: 'Máy đo hiện trường 3 trong 1 kết hợp quang phổ kế, đo pH độ chính xác 0.01 pH và đo độ đục đến 1100 NTU/FNU.',
      description: 'WTW pHotoFlex Turb (Đức) sử dụng nguồn sáng LED 7 bước sóng (436–860 nm), lưu trữ 1000 bộ dữ liệu, hoạt động tới 3000 phép đo với 4 pin 1.5V, thuận tiện cho công tác kiểm tra hiện trường.',
      sourceUrl: 'https://envimart.vn/shop/product/photoflex-turb-may-o-ph-o-uc-cam-tay-hang-wtw-uc-2571',
      specs: [
        ['Hãng sản xuất', 'WTW / Xylem Analytics'],
        ['Xuất xứ', 'Đức'],
        ['Bước sóng LED (nm)', '436, 517, 557, 594, 610, 690 + 860'],
        ['Thang đo / Sai số pH', '0.00 – 16.00 pH · ±0.01 pH (hiệu chuẩn 1–3 điểm)'],
        ['Thang đo / Sai số độ đục', '0 – 1100 NTU/FNU · 0.01 NTU hoặc 2%'],
        ['Bộ nhớ / Pin', '1000 bộ dữ liệu · 4 pin 1.5V (khoảng 3000 lần đo)']
      ]
    },
    {
      slug: 'may-do-ph-orp-cam-tay-wtw-profiline-ph-3110',
      name: 'Máy đo pH / ORP cầm tay WTW ProfiLine pH 3110',
      category: 'phong-thi-nghiem',
      brand: 'WTW / Xylem Analytics',
      origin: 'Đức',
      model: 'ProfiLine pH 3110',
      sku: 'pH-3110',
      image: 'assets/img/products/profiline-ph-3110.jpg',
      featured: false,
      highlightSpec: 'Chống nước · Bền bỉ hiện trường & phòng lab',
      summary: 'Máy đo pH, mV/ORP và nhiệt độ cầm tay thiết kế chắc chắn, thao tác đơn giản cho kỹ sư vận hành hệ thống xử lý nước.',
      description: 'WTW ProfiLine pH 3110 được thiết kế chống nước, bàn phím silicone bền bỉ và chức năng AutoRead giúp đọc kết quả ổn định nhanh chóng khi kiểm tra nước thải tại hiện trường.',
      sourceUrl: 'https://envimart.vn/shop/product/ph-3110-may-o-ph-orp-cam-tay-profiline-16521',
      specs: [
        ['Hãng sản xuất', 'WTW / Xylem Analytics'],
        ['Xuất xứ', 'Đức'],
        ['Model', 'ProfiLine pH 3110'],
        ['Chỉ tiêu đo', 'pH, mV / ORP, Nhiệt độ'],
        ['Ứng dụng', 'Kiểm tra nhanh hiện trường, vận hành trạm xử lý nước thải & phòng lab']
      ]
    }
  ]
};

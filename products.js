const products = [
  {
    "name": "بادة ماوس عربية H-2",
    "category": "بادات",
    "description": "بادة ماوس برسمة عربية رياضية حمرا وحواف زرقا مخيطة، سطح ناعم Silk Gliding لحركة سلسة.",
    "image": "pad-car-h2.webp"
  },
  {
    "name": "بادة ماوس Wild Wolf Win2 X-7",
    "category": "بادات",
    "description": "بادة جيمينج رمادية سطح دقيق Precision Gaming Surface لحركة سريعة وثابتة، وحواف مخيطة.",
    "image": "pad-wild-wolf-x7.webp"
  },
  {
    "name": "بادة مكتب خريطة العالم 30×70",
    "category": "بادات",
    "description": "بادة مكتب كبيرة مقاس 30×70 برسمة خريطة العالم، تكفي الكيبورد والماوس وتدي شكل شيك للمكتب.",
    "image": "pad-map-30x70.webp"
  },
  {
    "name": "بادة ماوس Logitech LKSM-F2",
    "category": "بادات",
    "description": "بادة ماوس سودا خامة مطاط وقماش طبيعي، سطح ناعم لحركة دقيقة وثابتة للشغل والمذاكرة.",
    "image": "pad-logitech-lksm-f2.webp"
  },
  {
    "name": "بادة ماوس Zero بمسند جل",
    "category": "بادات",
    "description": "بادة ماوس زرقا بمسند معصم جل مريح، بتقلل تعب الإيد في الشغل واللعب الطويل.",
    "image": "pad-zero-gel.webp"
  },
  {
    "name": "مشترك كهربا Zero ZR-26",
    "category": "مشتركات",
    "description": "مشترك 4 مخارج ملونة كل مخرج بمفتاح لوحده، و3 منافذ USB للشحن، أقصى حمل 10A 250V.",
    "image": "power-zero-zr26.webp"
  },
  {
    "name": "حامل شاشة FOX FM-01 ثابت 17-37",
    "category": "حوامل الشاشات",
    "description": "LED/LCD Fixed Mount - 17 إلى 37 بوصة. اسأل عن السعر والتوفر.",
    "image": "product-124.webp"
  },
  {
    "name": "سماعة i13AP سلكية سودا",
    "category": "هيدفون",
    "description": "Wired Headset - مدخل 3.5mm - بمايك. اسأل عن السعر والتوفر.",
    "image": "product-125.webp"
  },
  {
    "name": "سماعة Smile MOR-600AP بيز",
    "category": "هيدفون",
    "description": "Bass Headphone - سلكية - بمايك. اسأل عن السعر والتوفر.",
    "image": "product-126.webp"
  },
  {
    "name": "سماعة i13AP سلكية كحلي",
    "category": "هيدفون",
    "description": "Wired Headset - مدخل 3.5mm - بمايك. اسأل عن السعر والتوفر.",
    "image": "product-127.webp"
  },
  {
    "name": "سماعة Sony XM15",
    "category": "هيدفون",
    "description": "Hi-Res Audio - 360 Reality Audio. اسأل عن السعر والتوفر.",
    "image": "product-128.webp"
  },
  {
    "name": "سماعة Extra Bass MDR-600AP",
    "category": "هيدفون",
    "description": "Bass Headphones - سلكية - بمايك للمكالمات. اسأل عن السعر والتوفر.",
    "image": "product-129.webp"
  },
  {
    "name": "راك M.2 ‏LAVA ‏NVMe ‏USB 3.1",
    "category": "قطع غيار",
    "description": "M.2 SSD to USB3.1 Enclosure - NVMe - 10Gbps. اسأل عن السعر والتوفر.",
    "image": "product-115.webp"
  },
  {
    "name": "محول VGA إلى HDMI بصوت Zero",
    "category": "الكابلات",
    "description": "VGA to HDTV Adapter with Audio - 1080. اسأل عن السعر والتوفر.",
    "image": "product-116.webp"
  },
  {
    "name": "تستر كابلات نت APlus AB-77T",
    "category": "أسلاك نت",
    "description": "Network Cable Tester RJ45 and RJ11. اسأل عن السعر والتوفر.",
    "image": "product-117.webp"
  },
  {
    "name": "باور سبلاي كاميرات ZVISION بمروحة",
    "category": "كاميرات مراقبة",
    "description": "CCTV Power Supply - حماية من الحمل الزائد. اسأل عن السعر والتوفر.",
    "image": "product-118.webp"
  },
  {
    "name": "باور سبلاي كاميرات ZVISION ‏12V 20A",
    "category": "كاميرات مراقبة",
    "description": "CCTV Power Supply 12V 20A - بمروحة. اسأل عن السعر والتوفر.",
    "image": "product-119.webp"
  },
  {
    "name": "ماوس Zero ZR-205 سلكي",
    "category": "ماوسات",
    "description": "Wired Mouse - USB. اسأل عن السعر والتوفر.",
    "image": "product-120.webp"
  },
  {
    "name": "حامل شاشة Crash X4000 متحرك 26-55",
    "category": "حوامل الشاشات",
    "description": "LED/LCD Wall Mount - ذراع متحرك - 26 إلى 55 بوصة. اسأل عن السعر والتوفر.",
    "image": "product-121.webp"
  },
  {
    "name": "حامل شاشة GHOST GH02 ‏26-63",
    "category": "حوامل الشاشات",
    "description": "Wall Mount - 26 إلى 63 بوصة - بميزان. اسأل عن السعر والتوفر.",
    "image": "product-122.webp"
  },
  {
    "name": "حامل شاشة FORCE PM-55F ثابت لحد 56",
    "category": "حوامل الشاشات",
    "description": "LED/LCD Fixed Mount - لحد 56 بوصة - صناعة مصرية. اسأل عن السعر والتوفر.",
    "image": "product-123.webp"
  },
  {
    "name": "سبلتر HDMI ‏Zero واحد لاتنين 4K",
    "category": "الكابلات",
    "description": "HDTV 4K 1X2 Splitter - 4Kx2K - بأدابتور. اسأل عن السعر والتوفر.",
    "image": "product-106.webp"
  },
  {
    "name": "سويتش D-Link DES-1008C ‏8 مخارج",
    "category": "راوترات وشبكات",
    "description": "8-Port 10/100Mbps Desktop Switch. اسأل عن السعر والتوفر.",
    "image": "product-107.webp"
  },
  {
    "name": "محول HDMI إلى AV ‏Zero ميني",
    "category": "الكابلات",
    "description": "HDTV2AV - UP Scaler 1080P - RCA. اسأل عن السعر والتوفر.",
    "image": "product-108.webp"
  },
  {
    "name": "سبلتر HDMI ‏Zero واحد لثمانية 4K",
    "category": "الكابلات",
    "description": "HDTV 4K 1X8 Splitter - 4Kx2K - بأدابتور. اسأل عن السعر والتوفر.",
    "image": "product-109.webp"
  },
  {
    "name": "هب Type-C ‏5in1 بلان وHDMI",
    "category": "إكسسوارات",
    "description": "Type-C to HDTV 5 in 1 - LAN + USB + HDTV 4K. اسأل عن السعر والتوفر.",
    "image": "product-110.webp"
  },
  {
    "name": "حماية كيبورد لابتوب شفافة",
    "category": "إكسسوارات",
    "description": "Keyboard Protective Film - ضد المية والتراب. اسأل عن السعر والتوفر.",
    "image": "product-111.webp"
  },
  {
    "name": "سويتش HDMI ‏Zero خمسة لواحد 4K بريموت",
    "category": "الكابلات",
    "description": "HDTV Switch 5 to 1 - 4K Ultra HD - بريموت. اسأل عن السعر والتوفر.",
    "image": "product-112.webp"
  },
  {
    "name": "اكستندر HDMI ‏ZVISION بكابل نت",
    "category": "الكابلات",
    "description": "HDTV Extender by Cat-5e/6 - 4K 2K - من غير باور. اسأل عن السعر والتوفر.",
    "image": "product-113.webp"
  },
  {
    "name": "هب USB أربع مخارج معدن فضي",
    "category": "إكسسوارات",
    "description": "USB Hub 4 Ports - معدن - سلك قصير. اسأل عن السعر والتوفر.",
    "image": "product-114.webp"
  },
  {
    "name": "وصلة BNC للكاميرات",
    "category": "كاميرات مراقبة",
    "description": "BNC Pigtail - وصلة كاميرات مراقبة. اسأل عن السعر والتوفر.",
    "image": "product-97.webp"
  },
  {
    "name": "اسكرينة وحماية لابتوب LAVA ‏4in1 ‏15.6",
    "category": "إكسسوارات",
    "description": "Laptop Skin Pack 4 in 1 - مقاس 15.6 بوصة. اسأل عن السعر والتوفر.",
    "image": "product-98.webp"
  },
  {
    "name": "ستاند لابتوب وتابلت دوار SG-20 أسود",
    "category": "إكسسوارات",
    "description": "Rotary Stand 360 - معدن - قابل للتعديل. اسأل عن السعر والتوفر.",
    "image": "product-99.webp"
  },
  {
    "name": "ستاند لابتوب وتابلت دوار SG-19 فضي",
    "category": "إكسسوارات",
    "description": "Rotary Stand 360 - معدن - قابل للتعديل. اسأل عن السعر والتوفر.",
    "image": "product-100.webp"
  },
  {
    "name": "قاعدة تبريد Zero ZR450",
    "category": "إكسسوارات",
    "description": "Cooling Pad - مروحة 140mm - هب USB. اسأل عن السعر والتوفر.",
    "image": "product-101.webp"
  },
  {
    "name": "قاعدة تبريد LAVA ST-125 مروحتين",
    "category": "إكسسوارات",
    "description": "Cooling Pad - مروحتين بإضاءة زرقا - حامل موبايل. اسأل عن السعر والتوفر.",
    "image": "product-102.webp"
  },
  {
    "name": "قاعدة تبريد LAVA ST-120 مروحة",
    "category": "إكسسوارات",
    "description": "Cooling Pad - مروحة بإضاءة زرقا - حامل موبايل. اسأل عن السعر والتوفر.",
    "image": "product-103.webp"
  },
  {
    "name": "قاعدة تبريد Zero ZR650 مروحتين",
    "category": "إكسسوارات",
    "description": "Cooling Pad - مروحتين بإضاءة زرقا - USB. اسأل عن السعر والتوفر.",
    "image": "product-104.webp"
  },
  {
    "name": "مقوي واي فاي TP-Link TL-WA850RE",
    "category": "راوترات وشبكات",
    "description": "Wi-Fi Range Extender N300 - 300Mbps. اسأل عن السعر والتوفر.",
    "image": "product-105.webp"
  },
  {
    "name": "اكستندر HDMI ‏60 متر HDTV-60M",
    "category": "الكابلات",
    "description": "HDMI Extender 60M - Full HD 1080p - بكابل نت. اسأل عن السعر والتوفر.",
    "image": "product-90.webp"
  },
  {
    "name": "سبلتر HDMI ‏APlus واحد لأربعة",
    "category": "الكابلات",
    "description": "HDTV Splitter 1x4 - 1080P 2K/4K/8K. اسأل عن السعر والتوفر.",
    "image": "product-91.webp"
  },
  {
    "name": "اكستندر KVM ‏4K ‏120 متر ZVISION",
    "category": "الكابلات",
    "description": "4K 120M KVM Extender - كيبورد وماوس وصوت. اسأل عن السعر والتوفر.",
    "image": "product-92.webp"
  },
  {
    "name": "اكستندر KVM ‏60 متر بصوت ZVISION",
    "category": "الكابلات",
    "description": "HDTV 60M KVM Extender With Audio - 1080p. اسأل عن السعر والتوفر.",
    "image": "product-93.webp"
  },
  {
    "name": "سبلتر HDMI واحد لاتنين 4K",
    "category": "الكابلات",
    "description": "HD Splitter 1x2 - 4K x 2K - 1.4B. اسأل عن السعر والتوفر.",
    "image": "product-94.webp"
  },
  {
    "name": "مايك ysdzl YS-887 احترافي",
    "category": "إكسسوارات",
    "description": "Professional Microphone - سلكي. اسأل عن السعر والتوفر.",
    "image": "product-95.webp"
  },
  {
    "name": "وصلة باور DC أنثى للكاميرات",
    "category": "كاميرات مراقبة",
    "description": "DC Female Pigtail - وصلة باور كاميرات. اسأل عن السعر والتوفر.",
    "image": "product-96.webp"
  },
  {
    "name": "كيبورد وماوس Zero ZR-8406 لاسلكي",
    "category": "كيبوردات",
    "description": "Keyboard & Mouse Combo - مفاتيح دائرية - لاسلكي. اسأل عن السعر والتوفر.",
    "image": "product-84.webp"
  },
  {
    "name": "كيبورد Crash X9 ميني سلكي",
    "category": "كيبوردات",
    "description": "Wired Mini Keyboard - 78 مفتاح - عربي إنجليزي. اسأل عن السعر والتوفر.",
    "image": "product-85.webp"
  },
  {
    "name": "كيبورد BORA ميكانيكال جيمينج",
    "category": "كيبوردات",
    "description": "Mechanical Gaming Keyboard - Blue Switch - إضاءة RGB. اسأل عن السعر والتوفر.",
    "image": "product-86.webp"
  },
  {
    "name": "كيبورد AOC GK410 ميكانيكال جيمينج",
    "category": "كيبوردات",
    "description": "Mechanical Gaming Keyboard - Blue Switch - إضاءة RGB. اسأل عن السعر والتوفر.",
    "image": "product-87.webp"
  },
  {
    "name": "كيبورد وماوس Zero ZR-5906 سلكي",
    "category": "كيبوردات",
    "description": "Keyboard And Mouse Combo - Business Keyboard. اسأل عن السعر والتوفر.",
    "image": "product-88.webp"
  },
  {
    "name": "بادة ماوس X-7 خضرا",
    "category": "إكسسوارات",
    "description": "Mouse Pad X-7 - Win 2. اسأل عن السعر والتوفر.",
    "image": "product-89.webp"
  },
  {
    "name": "كرت واي فاي TP-Link TL-WN725N",
    "category": "راوترات وشبكات",
    "description": "150Mbps Wireless N Nano USB Adapter. اسأل عن السعر والتوفر.",
    "image": "product-75.webp"
  },
  {
    "name": "محول VGA إلى HDMI",
    "category": "الكابلات",
    "description": "VGA TO HDTV - Full HD 1080p. اسأل عن السعر والتوفر.",
    "image": "product-76.webp"
  },
  {
    "name": "سبيكر Zero ZR-240S محمول",
    "category": "الاسبيكر الصغير",
    "description": "Portable Speaker - حامل موبايل - 600mAh. اسأل عن السعر والتوفر.",
    "image": "product-77.webp"
  },
  {
    "name": "كيباد أرقام ADMIN Mini لاسلكي",
    "category": "كيبوردات",
    "description": "Numeric Keypad Mini - 2.4GHz - Super Thin. اسأل عن السعر والتوفر.",
    "image": "product-78.webp"
  },
  {
    "name": "سبلتر HDMI واحد لأربعة",
    "category": "الكابلات",
    "description": "HDTV Splitter 1x4 - 1080P 3D - Ver 1.4. اسأل عن السعر والتوفر.",
    "image": "product-79.webp"
  },
  {
    "name": "سبيكر Point PT-123",
    "category": "الاسبيكر الصغير",
    "description": "Multimedia USB 2.0 Speaker - قطعتين. اسأل عن السعر والتوفر.",
    "image": "product-80.webp"
  },
  {
    "name": "كيباد أرقام سلكي",
    "category": "كيبوردات",
    "description": "Numeric Keypad - USB - Plug and Play. اسأل عن السعر والتوفر.",
    "image": "product-81.webp"
  },
  {
    "name": "هب SAFETY TC-41 Type-C",
    "category": "إكسسوارات",
    "description": "4-in-1 Type-C Hub - Fast Speed. اسأل عن السعر والتوفر.",
    "image": "product-82.webp"
  },
  {
    "name": "هب Zero Type-C 8in1 بلان",
    "category": "إكسسوارات",
    "description": "Type-C to HDTV 8 in 1 - LAN RJ45 - 4K - USB 3.0 - SD/TF - PD. اسأل عن السعر والتوفر.",
    "image": "product-83.webp"
  },
  {
    "name": "هب USB 3.0 أربع مخارج 30 سم",
    "category": "إكسسوارات",
    "description": "4 Port USB 3.0 Hub - كابل 30 سم. اسأل عن السعر والتوفر.",
    "image": "product-66.webp"
  },
  {
    "name": "سبيكر Zero ZR120 ميني بإضاءة",
    "category": "الاسبيكر الصغير",
    "description": "Mini Digital Speaker - إضاءة RGB - قطعتين. اسأل عن السعر والتوفر.",
    "image": "product-67.webp"
  },
  {
    "name": "أدابتور Admix 9V 2A",
    "category": "شواحن وأدبترات",
    "description": "AC/DC Adaptor - 9V 2A. اسأل عن السعر والتوفر.",
    "image": "product-68.webp"
  },
  {
    "name": "مايك BOYA BY-M1",
    "category": "إكسسوارات",
    "description": "Lavalier Microphone - مايك كرافتة للموبايل والكاميرا. اسأل عن السعر والتوفر.",
    "image": "product-69.webp"
  },
  {
    "name": "سبيكر Smile S901 ميني",
    "category": "الاسبيكر الصغير",
    "description": "Mini Digital Speakers - قطعتين USB. اسأل عن السعر والتوفر.",
    "image": "product-70.webp"
  },
  {
    "name": "شاحن لابتوب 19.5V 3.5A سن 4.0x1.7",
    "category": "شواحن وأدبترات",
    "description": "AC Adaptor - 19.5V 3.5A - 4.0x1.7mm. اسأل عن السعر والتوفر.",
    "image": "product-71.webp"
  },
  {
    "name": "شاحن لابتوب HP 65W سن أزرق",
    "category": "شواحن وأدبترات",
    "description": "HP 65W - 19.5V 3.33A - 4.5x3.0mm سن أزرق. اسأل عن السعر والتوفر.",
    "image": "product-72.webp"
  },
  {
    "name": "سبيكر LAVA ST-70 ساوند بار RGB",
    "category": "الاسبيكر الصغير",
    "description": "Multimedia Speaker - إضاءة RGB - بكرة صوت. اسأل عن السعر والتوفر.",
    "image": "product-73.webp"
  },
  {
    "name": "أدابتور Admix AC/DC",
    "category": "شواحن وأدبترات",
    "description": "AC 110V-240V / DC Adaptor - اسأل عن الفولت. اسأل عن السعر والتوفر.",
    "image": "product-74.webp"
  },
  {
    "name": "محول HDMI إلى VGA بصوت",
    "category": "الكابلات",
    "description": "HDMI to VGA + Audio - من غير باور خارجي. اسأل عن السعر والتوفر.",
    "image": "product-57.webp"
  },
  {
    "name": "سبيكر LAVA ST-48 ميني",
    "category": "الاسبيكر الصغير",
    "description": "Mini Digital Speakers - قطعتين. اسأل عن السعر والتوفر.",
    "image": "product-58.webp"
  },
  {
    "name": "سبيكر Zero Z235 محمول",
    "category": "الاسبيكر الصغير",
    "description": "Portable Speaker - ساوند بار. اسأل عن السعر والتوفر.",
    "image": "product-59.webp"
  },
  {
    "name": "سبيكر Zero Z222 محمول بإضاءة",
    "category": "الاسبيكر الصغير",
    "description": "Portable Speaker - إضاءة زرقا - TF. اسأل عن السعر والتوفر.",
    "image": "product-60.webp"
  },
  {
    "name": "سبيكر Crash X-5",
    "category": "الاسبيكر الصغير",
    "description": "Bass Voice 2.0 Multimedia Speakers. اسأل عن السعر والتوفر.",
    "image": "product-61.webp"
  },
  {
    "name": "سبيكر Zero ZR-70 خشب",
    "category": "الاسبيكر الصغير",
    "description": "Multimedia Wooden Speaker - USB. اسأل عن السعر والتوفر.",
    "image": "product-62.webp"
  },
  {
    "name": "سبيكر GAMMA GT-309 بإضاءة",
    "category": "الاسبيكر الصغير",
    "description": "Multimedia Speaker - إضاءة ملونة. اسأل عن السعر والتوفر.",
    "image": "product-63.webp"
  },
  {
    "name": "سبيكر Zero Z230 محمول",
    "category": "الاسبيكر الصغير",
    "description": "Portable Speaker - ساوند بار ببكرة صوت. اسأل عن السعر والتوفر.",
    "image": "product-64.webp"
  },
  {
    "name": "كيبورد سيليكون مرن",
    "category": "كيبوردات",
    "description": "Flexible Keyboard - عربي إنجليزي - USB - ضد المية. اسأل عن السعر والتوفر.",
    "image": "product-65.webp"
  },
  {
    "name": "هب Zero USB 2.0 أربع مخارج بمفاتيح",
    "category": "إكسسوارات",
    "description": "4 Port USB 2.0 Hub - مفتاح تشغيل لكل مخرج. اسأل عن السعر والتوفر.",
    "image": "product-55.webp"
  },
  {
    "name": "راكة هارد تانية للابتوب 12.7mm",
    "category": "قطع غيار",
    "description": "Second HDD Caddy 12.7MM - مكان هارد إضافي بدل الـ DVD. اسأل عن السعر والتوفر.",
    "image": "product-56.webp"
  },
  {
    "name": "بادة ماوس جيمينج L-11",
    "category": "إكسسوارات",
    "description": "Gaming Mouse Pad - Silk Gliding - شكل سجادة. اسأل عن السعر والتوفر.",
    "image": "product-53.webp"
  },
  {
    "name": "سبيكر محمول Portable Speaker",
    "category": "الاسبيكر الصغير",
    "description": "Powerful Bass - حامل موبايل - اسأل عن المواصفات. اسأل عن السعر والتوفر.",
    "image": "product-54.webp"
  },
  {
    "name": "ماوس Zero ZR-1800 جيمينج",
    "category": "ماوسات",
    "description": "1800 DPI - 7 أزرار - سلكي USB. اسأل عن السعر والتوفر.",
    "image": "product-47.webp"
  },
  {
    "name": "ماوس HD MAX HD-1000 جيمينج",
    "category": "ماوسات",
    "description": "6D Gaming Mouse - سلكي USB - إضاءة. اسأل عن السعر والتوفر.",
    "image": "product-48.webp"
  },
  {
    "name": "هارد خارجي WD",
    "category": "قطع غيار",
    "description": "Portable Hard Drive - USB 3.0 - اسأل عن المساحة. اسأل عن السعر والتوفر.",
    "image": "product-49.webp"
  },
  {
    "name": "شاحن لابتوب APlus",
    "category": "شواحن وأدبترات",
    "description": "AC/DC Laptop Adaptor - اسأل عن الموديل المناسب لجهازك. اسأل عن السعر والتوفر.",
    "image": "product-50.webp"
  },
  {
    "name": "هب USB 3.0 أربع مخارج",
    "category": "إكسسوارات",
    "description": "4 Port USB 3.0 Hub - سرعة 5G. اسأل عن السعر والتوفر.",
    "image": "product-51.webp"
  },
  {
    "name": "راك هارد خارجي 2.5 بوصة",
    "category": "قطع غيار",
    "description": "HDD/SSD Enclosure - SATA III - USB 3.0 - من غير مسامير. اسأل عن السعر والتوفر.",
    "image": "product-52.webp"
  },
  {
    "name": "شاحن لابتوب HP 19.5V 3.5A",
    "category": "شواحن وأدبترات",
    "description": "مقاس السن 4.8x1.7 مم. اسأل عن السعر والتوفر.",
    "image": "product-39.webp"
  },
  {
    "name": "راك هارد داخلي HDD Caddy",
    "category": "قطع غيار",
    "description": "لتركيب هارد أو SSD مكان الـDVD في اللابتوب. اسأل عن السعر والتوفر.",
    "image": "product-40.webp"
  },
  {
    "name": "أدابتر كاميرات LAVA 12V 2A",
    "category": "كاميرات مراقبة",
    "description": "CCTV Power Supply - لكاميرات المراقبة. اسأل عن السعر والتوفر.",
    "image": "product-41.webp"
  },
  {
    "name": "شاحن لابتوب LAVA",
    "category": "شواحن وأدبترات",
    "description": "Notebook Power Adapter - اسأل عن الموديل المناسب لجهازك. اسأل عن السعر والتوفر.",
    "image": "product-42.webp"
  },
  {
    "name": "مايك كاميرات مراقبة AD-AU18",
    "category": "كاميرات مراقبة",
    "description": "Surveillance Microphone AD-AU18 - لتسجيل الصوت مع الكاميرات. اسأل عن السعر والتوفر.",
    "image": "product-43.webp"
  },
  {
    "name": "شاحن لابتوب Lenovo 90W",
    "category": "شواحن وأدبترات",
    "description": "20V 4.5A - سن USB. اسأل عن السعر والتوفر.",
    "image": "product-44.webp"
  },
  {
    "name": "شاحن لابتوب Dell 65W Type-C",
    "category": "شواحن وأدبترات",
    "description": "65W - وصلة Type-C. اسأل عن السعر والتوفر.",
    "image": "product-45.webp"
  },
  {
    "name": "سبيكر كمبيوتر Smile S002",
    "category": "الاسبيكر الصغير",
    "description": "سماعات مكتب صغيرة للكمبيوتر واللابتوب. اسأل عن السعر والتوفر.",
    "image": "product-46.webp"
  },
  {
    "name": "ماوس Zero سلكي ZR",
    "category": "ماوسات",
    "description": "سلكي USB - 1200 DPI - موديلات ZR-250 لحد ZR-450. اسأل عن السعر والتوفر والألوان المتاحة.",
    "image": "product-16.webp"
  },
  {
    "name": "ماوس Gigamax G-1400 لاسلكي",
    "category": "ماوسات",
    "description": "قابل للشحن - 2.4GHz + بلوتوث 5.1. اسأل عن السعر والتوفر والألوان المتاحة.",
    "image": "product-17.webp"
  },
  {
    "name": "ماوس Gigamax G-1300 لاسلكي",
    "category": "ماوسات",
    "description": "قابل للشحن - 2.4GHz + بلوتوث 5.1. اسأل عن السعر والتوفر والألوان المتاحة.",
    "image": "product-18.webp"
  },
  {
    "name": "ماوس Gigamax G-1500 لاسلكي",
    "category": "ماوسات",
    "description": "قابل للشحن - 2.4GHz + بلوتوث 5.1. اسأل عن السعر والتوفر والألوان المتاحة.",
    "image": "product-19.webp"
  },
  {
    "name": "ماوس HP M30 سلكي",
    "category": "ماوسات",
    "description": "Wired Mouse - USB. اسأل عن السعر والتوفر والألوان المتاحة.",
    "image": "product-20.webp"
  },
  {
    "name": "ماوس جيمنج Redragon M609",
    "category": "ماوسات",
    "description": "3200 DPI - 6 أزرار. اسأل عن السعر والتوفر والألوان المتاحة.",
    "image": "product-21.webp"
  },
  {
    "name": "ماوس Gamma M-63",
    "category": "ماوسات",
    "description": "سلكي USB. اسأل عن السعر والتوفر والألوان المتاحة.",
    "image": "product-22.webp"
  },
  {
    "name": "ماوس Zero أحمر سلكي",
    "category": "ماوسات",
    "description": "Optical Mouse - USB. اسأل عن السعر والتوفر والألوان المتاحة.",
    "image": "product-23.webp"
  },
  {
    "name": "ماوس Zero ZR-1100 لاسلكي",
    "category": "ماوسات",
    "description": "Photoelectric - 1000 DPI. اسأل عن السعر والتوفر والألوان المتاحة.",
    "image": "product-24.webp"
  },
  {
    "name": "ماوس Zero ZR-1040 لاسلكي",
    "category": "ماوسات",
    "description": "Wireless Mouse. اسأل عن السعر والتوفر والألوان المتاحة.",
    "image": "product-25.webp"
  },
  {
    "name": "ماوس Zero ZA-1030 لاسلكي",
    "category": "ماوسات",
    "description": "Wireless Mouse. اسأل عن السعر والتوفر والألوان المتاحة.",
    "image": "product-26.webp"
  },
  {
    "name": "ماوس جيمنج T-Dagger Rawmana",
    "category": "ماوسات",
    "description": "3600 DPI - إضاءة Backlight. اسأل عن السعر والتوفر والألوان المتاحة.",
    "image": "product-27.webp"
  },
  {
    "name": "ماوس Zero ZR-150 سلكي",
    "category": "ماوسات",
    "description": "Optical Mouse - USB. اسأل عن السعر والتوفر والألوان المتاحة.",
    "image": "product-28.webp"
  },
  {
    "name": "ماوس جيمنج G270",
    "category": "ماوسات",
    "description": " - Optical Sensor. اسأل عن السعر والتوفر والألوان المتاحة.",
    "image": "product-29.webp"
  },
  {
    "name": "ماوس Gigamax G-1100 لاسلكي",
    "category": "ماوسات",
    "description": "قابل للشحن - 2.4GHz + بلوتوث 5.1. اسأل عن السعر والتوفر والألوان المتاحة.",
    "image": "product-30.webp"
  },
  {
    "name": "ماوس Fox سلكي",
    "category": "ماوسات",
    "description": "Optical - 1000 DPI - USB. اسأل عن السعر والتوفر والألوان المتاحة.",
    "image": "product-31.webp"
  },
  {
    "name": "ماوس Gigamax G-1200 لاسلكي",
    "category": "ماوسات",
    "description": "قابل للشحن - 2.4GHz + بلوتوث 5.1. اسأل عن السعر والتوفر والألوان المتاحة.",
    "image": "product-32.webp"
  },
  {
    "name": "ماوس Zero أصفر سلكي",
    "category": "ماوسات",
    "description": "Optical Mouse - USB. اسأل عن السعر والتوفر والألوان المتاحة.",
    "image": "product-33.webp"
  },
  {
    "name": "ماوس Zero سلكي",
    "category": "ماوسات",
    "description": "Optical Mouse - موديلات ZR. اسأل عن السعر والتوفر والألوان المتاحة.",
    "image": "product-34.webp"
  },
  {
    "name": "ماوس جيمنج Jedel GM611",
    "category": "ماوسات",
    "description": "سلكي 7D - إضاءة. اسأل عن السعر والتوفر والألوان المتاحة.",
    "image": "product-35.webp"
  },
  {
    "name": "مؤشر ليزر Wireless Presenter",
    "category": "إكسسوارات",
    "description": "ريموت عرض لاسلكي. اسأل عن السعر والتوفر والألوان المتاحة.",
    "image": "product-36.webp"
  },
  {
    "name": "ماوس HP W10 لاسلكي",
    "category": "ماوسات",
    "description": "بلوتوث + وايرلس - Dual Mode. اسأل عن السعر والتوفر والألوان المتاحة.",
    "image": "product-37.webp"
  },
  {
    "name": "ماوس Zero ZR3300 لاسلكي",
    "category": "ماوسات",
    "description": "بلوتوث + وايرلس - Silent Click. اسأل عن السعر والتوفر والألوان المتاحة.",
    "image": "product-38.webp"
  },
  {
    "name": "راوتر Tenda N301",
    "category": "راوترات وشبكات",
    "description": "",
    "image": "product-15.webp"
  },
  {
    "name": "كاميرا هيكفيجن خارجية 2MP",
    "category": "كاميرات مراقبة",
    "description": "",
    "image": "product-14.webp"
  },
  {
    "name": "كاميرا هيكفيجن داخلية Turbo HD",
    "category": "كاميرات مراقبة",
    "description": "",
    "image": "product-13.webp"
  },
  {
    "name": "سماعة Gigamax Plus Y-777",
    "category": "هيدفون",
    "description": "",
    "image": "product-12.webp"
  },
  {
    "name": "سماعة جيمنج HP H320",
    "category": "هيدفون",
    "description": "",
    "image": "product-11.webp"
  },
  {
    "name": "سماعة جيمنج AKORN P70",
    "category": "هيدفون",
    "description": "",
    "image": "product-10.webp"
  },
  {
    "name": "دراع بلايستيشن PS4 DualShock 4",
    "category": "دراعات",
    "description": "",
    "image": "product-9.webp"
  },
  {
    "name": "هب USB سبع مخارج APlus",
    "category": "إكسسوارات",
    "description": "",
    "image": "product-8.webp"
  },
  {
    "name": "شاحن سامسونج 65W",
    "category": "شواحن وأدبترات",
    "description": "",
    "image": "product-7.webp"
  },
  {
    "name": "سبيكر GAMMA",
    "category": "الاسبيكر الصغير",
    "description": "",
    "image": "product-1.webp"
  },
  {
    "name": "شنطة لابتوب يد",
    "category": "شنط لابتوب",
    "description": "",
    "image": "product-2.webp"
  },
  {
    "name": "شنطة ظهر لابتوب",
    "category": "شنط لابتوب",
    "description": "",
    "image": "product-3.webp"
  },
  {
    "name": "شنطة ظهر SMILE 102",
    "category": "شنط لابتوب",
    "description": "",
    "image": "product-4.webp"
  },
  {
    "name": "كيبورد + ماوس",
    "category": "كيبوردات",
    "description": "",
    "image": "product-5.webp"
  },
  {
    "name": "راك شبكات 9U",
    "category": "راوترات وشبكات",
    "description": "",
    "image": "product-6.webp"
  },
  {
    "name": "لابتوب استيراد Core i5",
    "category": "اللابات",
    "description": "",
    "image": ""
  },
  {
    "name": "كمبيوتر مكتبي",
    "category": "كمبيوتر",
    "description": "",
    "image": ""
  },
  {
    "name": "ذاكرة RAM DDR4",
    "category": "قطع غيار",
    "description": "",
    "image": ""
  },
  {
    "name": "وحدة تخزين SSD",
    "category": "قطع غيار",
    "description": "",
    "image": ""
  },
  {
    "name": "ماوس USB",
    "category": "ماوسات",
    "description": "",
    "image": ""
  },
  {
    "name": "كيبورد",
    "category": "كيبوردات",
    "description": "",
    "image": ""
  },
  {
    "name": "سماعة Headset",
    "category": "هيدفون",
    "description": "",
    "image": ""
  },
  {
    "name": "شاحن لابتوب",
    "category": "شواحن وأدبترات",
    "description": "",
    "image": ""
  },
  {
    "name": "كاميرا مراقبة",
    "category": "كاميرات مراقبة",
    "description": "",
    "image": ""
  },
  {
    "name": "جهاز DVR / NVR",
    "category": "كاميرات مراقبة",
    "description": "",
    "image": ""
  },
  {
    "name": "هارد مراقبة",
    "category": "كاميرات مراقبة",
    "description": "",
    "image": ""
  },
  {
    "name": "شنطة ظهر لابتوب Smile جيب أمامي سودا",
    "category": "شنط لابتوب",
    "description": "شنطة ظهر للابتوب بجيب أمامي - يوجد منها ألوان. اسأل عن السعر والتوفر.",
    "image": "product-310.webp"
  },
  {
    "name": "شنطة ظهر لابتوب رمادي وأسود",
    "category": "شنط لابتوب",
    "description": "شنطة ظهر للابتوب - يوجد منها ألوان. اسأل عن السعر والتوفر.",
    "image": "product-311.webp"
  },
  {
    "name": "جراب لابتوب سوستة أحمر",
    "category": "شنط لابتوب",
    "description": "جراب حماية للابتوب بسوستة - يوجد منها ألوان. اسأل عن السعر والتوفر.",
    "image": "product-312.webp"
  },
  {
    "name": "شنطة ظهر لابتوب Smile 2004 زرقا",
    "category": "شنط لابتوب",
    "description": "شنطة ظهر للابتوب موديل 2004 - يوجد منها ألوان. اسأل عن السعر والتوفر.",
    "image": "product-306.webp"
  },
  {
    "name": "شنطة ظهر لابتوب Smile مشجرة زرقا",
    "category": "شنط لابتوب",
    "description": "شنطة ظهر للابتوب - يوجد منها ألوان. اسأل عن السعر والتوفر.",
    "image": "product-307.webp"
  },
  {
    "name": "شنطة لابتوب Dell جلد يد سودا",
    "category": "شنط لابتوب",
    "description": "شنطة لابتوب جلد بيد - يوجد منها ألوان. اسأل عن السعر والتوفر.",
    "image": "product-308.webp"
  },
  {
    "name": "شنطة لابتوب Dell يد رمادي فاتح",
    "category": "شنط لابتوب",
    "description": "شنطة لابتوب بيد - يوجد منها ألوان. اسأل عن السعر والتوفر.",
    "image": "product-309.webp"
  },
  {
    "name": "شنطة لابتوب Smile يد سودا",
    "category": "شنط لابتوب",
    "description": "شنطة لابتوب بيد - يوجد منها ألوان. اسأل عن السعر والتوفر.",
    "image": "product-297.webp"
  },
  {
    "name": "شنطة لابتوب HP كتف زرقا",
    "category": "شنط لابتوب",
    "description": "شنطة لابتوب بيد وحزام كتف - يوجد منها ألوان. اسأل عن السعر والتوفر.",
    "image": "product-298.webp"
  },
  {
    "name": "شنطة ظهر لابتوب ذئب زرقا",
    "category": "شنط لابتوب",
    "description": "شنطة ظهر للابتوب - يوجد منها ألوان. اسأل عن السعر والتوفر.",
    "image": "product-299.webp"
  },
  {
    "name": "شنطة ظهر لابتوب Smile سودا",
    "category": "شنط لابتوب",
    "description": "شنطة ظهر للابتوب - يوجد منها ألوان. اسأل عن السعر والتوفر.",
    "image": "product-300.webp"
  },
  {
    "name": "شنطة لابتوب Dell يد وكتف سودا",
    "category": "شنط لابتوب",
    "description": "شنطة لابتوب بيد وحزام كتف - يوجد منها ألوان. اسأل عن السعر والتوفر.",
    "image": "product-301.webp"
  },
  {
    "name": "شنطة لابتوب HP كتف رمادي",
    "category": "شنط لابتوب",
    "description": "شنطة لابتوب بيد وحزام كتف - يوجد منها ألوان. اسأل عن السعر والتوفر.",
    "image": "product-302.webp"
  },
  {
    "name": "شنطة ظهر لابتوب HP أسود ورمادي",
    "category": "شنط لابتوب",
    "description": "شنطة ظهر للابتوب - يوجد منها ألوان. اسأل عن السعر والتوفر.",
    "image": "product-303.webp"
  },
  {
    "name": "شنطة ظهر لابتوب HP سودا",
    "category": "شنط لابتوب",
    "description": "شنطة ظهر للابتوب - يوجد منها ألوان. اسأل عن السعر والتوفر.",
    "image": "product-304.webp"
  },
  {
    "name": "شنطة لابتوب Dell يد رمادي",
    "category": "شنط لابتوب",
    "description": "شنطة لابتوب بيد - يوجد منها ألوان. اسأل عن السعر والتوفر.",
    "image": "product-305.webp"
  },
  {
    "name": "سماعة HP DHE-800 سلكية بمايك",
    "category": "هيدفون",
    "description": "سلكية جاكين 3.5 - مايك طويل. اسأل عن السعر والتوفر.",
    "image": "product-291.webp"
  },
  {
    "name": "سماعة HP Gaming H100 مضيئة",
    "category": "هيدفون",
    "description": "جيمينج سلكية - إضاءة RGB - مايك. اسأل عن السعر والتوفر.",
    "image": "product-292.webp"
  },
  {
    "name": "سماعة GH-10 سلكية بمايك",
    "category": "هيدفون",
    "description": "سلكية جاك 3.5 - تحكم في الصوت - كابل 1.8م. اسأل عن السعر والتوفر.",
    "image": "product-293.webp"
  },
  {
    "name": "سماعة Smile SH200 جيمينج مضيئة",
    "category": "هيدفون",
    "description": "جيمينج سلكية - إضاءة RGB - مايك. اسأل عن السعر والتوفر.",
    "image": "product-294.webp"
  },
  {
    "name": "سماعة Onikuma X29 جيمينج مضيئة",
    "category": "هيدفون",
    "description": "جيمينج سلكية - إضاءة RGB - مايك عازل للضوضاء. اسأل عن السعر والتوفر.",
    "image": "product-295.webp"
  },
  {
    "name": "سماعة Genius HS-04SU بمايك",
    "category": "هيدفون",
    "description": "ستيريو سلكية - مايك عازل للضوضاء. اسأل عن السعر والتوفر.",
    "image": "product-296.webp"
  },
  {
    "name": "دراعين Zero ZR-4001",
    "category": "دراعات",
    "description": "زوجي USB - اهتزاز مزدوج. اسأل عن السعر والتوفر.",
    "image": "product-283.webp"
  },
  {
    "name": "دراعين GAMMA Double Shock",
    "category": "دراعات",
    "description": "زوجي USB - اهتزاز مزدوج - للكمبيوتر وPS2. اسأل عن السعر والتوفر.",
    "image": "product-284.webp"
  },
  {
    "name": "بنسة أرجيهات زرقا",
    "category": "راوترات وشبكات",
    "description": "بنسة كبس أرجيهات شبكات وتليفون. اسأل عن السعر والتوفر.",
    "image": "product-285.webp"
  },
  {
    "name": "مايك مكتب كرة بقاعدة",
    "category": "إكسسوارات",
    "description": "مايك تسجيل بقاعدة ثلاثية - تقليل ضوضاء. اسأل عن السعر والتوفر.",
    "image": "product-286.webp"
  },
  {
    "name": "علبة أرجيهات Hummer RJ45",
    "category": "راوترات وشبكات",
    "description": "CAT5e / CAT6 - أطراف مطلية دهب. اسأل عن السعر والتوفر.",
    "image": "product-287.webp"
  },
  {
    "name": "سماعة قطة P47M بينك مضيئة",
    "category": "هيدفون",
    "description": "بلوتوث - ودان قطة مضيئة RGB. اسأل عن السعر والتوفر.",
    "image": "product-288.webp"
  },
  {
    "name": "سماعة Genius سلكية بمايك",
    "category": "هيدفون",
    "description": "سلكية جاك 3.5 - مايك - قابلة للطي. اسأل عن السعر والتوفر.",
    "image": "product-289.webp"
  },
  {
    "name": "منظف شاشة RG G-1018 بفوطة",
    "category": "إكسسوارات",
    "description": "اسبراي منظف شاشات ولابتوب مع فوطة مايكروفايبر. اسأل عن السعر والتوفر.",
    "image": "product-290.webp"
  },
  {
    "name": "بنسة أرجيهات HT-315 خضرا",
    "category": "راوترات وشبكات",
    "description": "3 in 1 - قص وتقشير وكبس RJ12 وRJ11. اسأل عن السعر والتوفر.",
    "image": "product-275.webp"
  },
  {
    "name": "سماعة JBL i13AP سلكية",
    "category": "هيدفون",
    "description": "Pure Bass - سلكية جاك 3.5 - أسود. اسأل عن السعر والتوفر.",
    "image": "product-276.webp"
  },
  {
    "name": "دراع Zero وايرلس 7in1",
    "category": "دراعات",
    "description": "وايرلس 2.4G - اهتزاز مزدوج - ريسيفر USB. اسأل عن السعر والتوفر.",
    "image": "product-277.webp"
  },
  {
    "name": "دراعين GamePad أحمر وأزرق",
    "category": "دراعات",
    "description": "دراعين USB للكمبيوتر - اهتزاز مزدوج. اسأل عن السعر والتوفر.",
    "image": "product-278.webp"
  },
  {
    "name": "دراعين Utopia TwinShock",
    "category": "دراعات",
    "description": "دراعين USB للكمبيوتر - اهتزاز مزدوج. اسأل عن السعر والتوفر.",
    "image": "product-279.webp"
  },
  {
    "name": "دراعين Ornima USB أسود",
    "category": "دراعات",
    "description": "USB Oppose Pad - دراعين في علبة واحدة. اسأل عن السعر والتوفر.",
    "image": "product-280.webp"
  },
  {
    "name": "دراعين Zero ZR-3001",
    "category": "دراعات",
    "description": "دراعين USB للكمبيوتر. اسأل عن السعر والتوفر.",
    "image": "product-281.webp"
  },
  {
    "name": "دراع Zero ZR-5001 أزرق",
    "category": "دراعات",
    "description": "سلكي USB للكمبيوتر - بأنالوج. اسأل عن السعر والتوفر.",
    "image": "product-282.webp"
  },
  {
    "name": "شاحن لابتوب ديل 65W سن رفيع",
    "category": "شواحن وأدبترات",
    "description": "19.5V 3.34A - سن 4.5×3.0. اسأل عن السعر والتوفر.",
    "image": "product-269.webp"
  },
  {
    "name": "شاحن لابتوب زيرو 96W متعدد",
    "category": "شواحن وأدبترات",
    "description": "شاحن عام AC/DC - 8 سنون مختلفة. اسأل عن السعر والتوفر.",
    "image": "product-270.webp"
  },
  {
    "name": "شاحن لابتوب توشيبا 65W",
    "category": "شواحن وأدبترات",
    "description": "19V 3.42A - سن 5.5×2.5. اسأل عن السعر والتوفر.",
    "image": "product-271.webp"
  },
  {
    "name": "شاحن لابتوب LE ‏90W سن USB",
    "category": "شواحن وأدبترات",
    "description": "20V 4.5A - سن USB PIN. اسأل عن السعر والتوفر.",
    "image": "product-272.webp"
  },
  {
    "name": "سماعة MK-14AP سلكية",
    "category": "هيدفون",
    "description": "سلكية - جاك 3.5mm - مايك. اسأل عن السعر والتوفر.",
    "image": "product-273.webp"
  },
  {
    "name": "دراع Point PT-550 زوجي",
    "category": "دراعات",
    "description": "دراعين USB - Double Shock. اسأل عن السعر والتوفر.",
    "image": "product-274.webp"
  },
  {
    "name": "اسبراي فوم منظف زيرو 650ml",
    "category": "إكسسوارات",
    "description": "فوم تنظيف متعدد الاستخدام - 650ml - بفرشاة. اسأل عن السعر والتوفر.",
    "image": "product-260.webp"
  },
  {
    "name": "اسبراي فوم منظف AKAI أخضر 650ml",
    "category": "إكسسوارات",
    "description": "فوم تنظيف وإزالة الأتربة - 650ml. اسأل عن السعر والتوفر.",
    "image": "product-261.webp"
  },
  {
    "name": "بلاور هواء كهرباء زيرو",
    "category": "إكسسوارات",
    "description": "بلاور كهرباء لتنظيف الأجهزة من الأتربة. اسأل عن السعر والتوفر.",
    "image": "product-262.webp"
  },
  {
    "name": "شاحن لابتوب HP ‏65W سن رفيع",
    "category": "شواحن وأدبترات",
    "description": "19.5V 3.33A - سن 4.5×3.0mm. اسأل عن السعر والتوفر.",
    "image": "product-263.webp"
  },
  {
    "name": "شاحن لابتوب HP ‏18.5V 3.5A",
    "category": "شواحن وأدبترات",
    "description": "18.5V 3.5A - سن 4.8×1.7mm. اسأل عن السعر والتوفر.",
    "image": "product-264.webp"
  },
  {
    "name": "شاحن لابتوب HP ‏90W سن كبير",
    "category": "شواحن وأدبترات",
    "description": "19V 4.74A - سن 7.4×5.0mm. اسأل عن السعر والتوفر.",
    "image": "product-265.webp"
  },
  {
    "name": "شاحن لابتوب ديل 65W تايب سي",
    "category": "شواحن وأدبترات",
    "description": "65W - وصلة Type-C. اسأل عن السعر والتوفر.",
    "image": "product-266.webp"
  },
  {
    "name": "شاحن لابتوب لينوفو 65W تايب سي",
    "category": "شواحن وأدبترات",
    "description": "65W - وصلة Type-C. اسأل عن السعر والتوفر.",
    "image": "product-267.webp"
  },
  {
    "name": "شاحن لابتوب ديل 90W سن كبير",
    "category": "شواحن وأدبترات",
    "description": "19.5V 4.62A - سن 7.4×5.0mm. اسأل عن السعر والتوفر.",
    "image": "product-268.webp"
  },
  {
    "name": "حجر UltraHero CR2025 ليثيوم 3V",
    "category": "بطاريات وحجارة",
    "description": "بطارية ليثيوم 3 فولت - كارت 5 حجر - للريموت والساعات. اسأل عن السعر والتوفر.",
    "image": "product-251.webp"
  },
  {
    "name": "حجر سوني CR2032 ليثيوم 3V",
    "category": "بطاريات وحجارة",
    "description": "بطارية ليثيوم 3 فولت - كارت 5 حجر - للريموت والمازربورد. اسأل عن السعر والتوفر.",
    "image": "product-252.webp"
  },
  {
    "name": "حجر LCD Digital CR1220 ليثيوم 3V",
    "category": "بطاريات وحجارة",
    "description": "بطارية ليثيوم 3 فولت - كارت 5 حجر. اسأل عن السعر والتوفر.",
    "image": "product-253.webp"
  },
  {
    "name": "مايك كاميرات مراقبة AD-AU10",
    "category": "كاميرات مراقبة",
    "description": "مايك صوت لكاميرات المراقبة - Built-in Pre-Amp - وصلات RCA. اسأل عن السعر والتوفر.",
    "image": "product-254.webp"
  },
  {
    "name": "شاحن أنكر Zolo 20W تايب سي",
    "category": "شواحن وأدبترات",
    "description": "شاحن سريع 20 وات - PD 3.0 - منفذ Type-C - أسود. اسأل عن السعر والتوفر.",
    "image": "product-255.webp"
  },
  {
    "name": "سماعة JBL Tune 510 هيدفون",
    "category": "هيدفون",
    "description": "Pure Bass - عزل ضوضاء - بطارية 12 ساعة - أسود. اسأل عن السعر والتوفر.",
    "image": "product-256.webp"
  },
  {
    "name": "اسطوانات Gigamax CD-R علبة 50",
    "category": "إكسسوارات",
    "description": "اسطوانات CD-R قابلة للتسجيل - 700MB - 80 دقيقة - 52x - علبة 50 اسطوانة. اسأل عن السعر والتوفر.",
    "image": "product-257.webp"
  },
  {
    "name": "محول فيشة Camtrly برتقالي",
    "category": "إكسسوارات",
    "description": "محول فيشة عالمي - 250V 10A - للسفر والبيت والمكتب. اسأل عن السعر والتوفر.",
    "image": "product-258.webp"
  },
  {
    "name": "محول فيشة 2 عين أسود",
    "category": "إكسسوارات",
    "description": "محول 2 مخرج - 250V 10A - خامة آمنة. اسأل عن السعر والتوفر.",
    "image": "product-259.webp"
  },
  {
    "name": "باور سبلاي كاميرات لافا 12V 20A",
    "category": "كاميرات مراقبة",
    "description": "CCTV Power Supply - 12 فولت 20 أمبير - بمروحة تبريد. اسأل عن السعر والتوفر.",
    "image": "product-243.webp"
  },
  {
    "name": "باور سبلاي كاميرات ZVision ‏12V 10A",
    "category": "كاميرات مراقبة",
    "description": "CCTV Power Supply - 12 فولت 10 أمبير - حماية من زيادة الجهد والتيار والحرارة. اسأل عن السعر والتوفر.",
    "image": "product-244.webp"
  },
  {
    "name": "باور سبلاي كاميرات ZVision ‏12V 5A",
    "category": "كاميرات مراقبة",
    "description": "CCTV Power Supply - 12 فولت 5 أمبير - حماية من زيادة الجهد والتيار والحرارة. اسأل عن السعر والتوفر.",
    "image": "product-245.webp"
  },
  {
    "name": "باور سبلاي كاميرات لافا ووتر بروف خارجي",
    "category": "كاميرات مراقبة",
    "description": "CCTV Power Supply - ضد المياه للاستخدام الخارجي Outdoor. اسأل عن السعر والتوفر.",
    "image": "product-246.webp"
  },
  {
    "name": "باور سبلاي كاميرات Precision ‏12V 20A",
    "category": "كاميرات مراقبة",
    "description": "CCTV Power Supply - 12 فولت 20 أمبير - بمروحة تبريد. اسأل عن السعر والتوفر.",
    "image": "product-247.webp"
  },
  {
    "name": "باور سبلاي كاميرات لافا ووتر بروف 12V 30A",
    "category": "كاميرات مراقبة",
    "description": "CCTV Power Supply - 12 فولت 30 أمبير - ضد المياه للاستخدام الخارجي. اسأل عن السعر والتوفر.",
    "image": "product-248.webp"
  },
  {
    "name": "حجر باناسونيك CR2032 ليثيوم 3V",
    "category": "بطاريات وحجارة",
    "description": "بطارية ليثيوم 3 فولت - كارت 4 حجر - للريموت والمازربورد. اسأل عن السعر والتوفر.",
    "image": "product-249.webp"
  },
  {
    "name": "حجر UltraHero CR2032 ليثيوم 3V",
    "category": "بطاريات وحجارة",
    "description": "بطارية ليثيوم 3 فولت - كارت 5 حجر - للريموت والمازربورد. اسأل عن السعر والتوفر.",
    "image": "product-250.webp"
  },
  {
    "name": "صب زيرو ZR10300 قطعتين",
    "category": "السماعات الكبيرة",
    "description": "2.0 Channel - بلوتوث - USB - ريموت. اسأل عن السعر والتوفر.",
    "image": "product-234.webp"
  },
  {
    "name": "صب فانتوم PH-10500 قطعتين",
    "category": "السماعات الكبيرة",
    "description": "بلوتوث - USB/SD - راديو FM - ريموت. اسأل عن السعر والتوفر.",
    "image": "product-235.webp"
  },
  {
    "name": "صب زيرو ZR6400 قطعتين",
    "category": "السماعات الكبيرة",
    "description": "2.0 Channel - بلوتوث - USB - راديو FM - ريموت. اسأل عن السعر والتوفر.",
    "image": "product-236.webp"
  },
  {
    "name": "صب زيرو ZR6800 قطعتين",
    "category": "السماعات الكبيرة",
    "description": "2.0 Channel - بلوتوث - شاشة LED - راديو FM - ريموت. اسأل عن السعر والتوفر.",
    "image": "product-237.webp"
  },
  {
    "name": "صب زيرو ZR8900D قطعتين برجي",
    "category": "السماعات الكبيرة",
    "description": "2.0 Channel - بلوتوث - USB - SD/MMC - شاشة LED. اسأل عن السعر والتوفر.",
    "image": "product-238.webp"
  },
  {
    "name": "صب زيرو ZR6820 قطعتين",
    "category": "السماعات الكبيرة",
    "description": "2.0 Channel - بلوتوث - USB - ريموت. اسأل عن السعر والتوفر.",
    "image": "product-239.webp"
  },
  {
    "name": "صب زيرو ZR6880 قطعتين",
    "category": "السماعات الكبيرة",
    "description": "2.0 Channel - بلوتوث - USB - ريموت. اسأل عن السعر والتوفر.",
    "image": "product-240.webp"
  },
  {
    "name": "صب زيرو ZR6300 قطعتين",
    "category": "السماعات الكبيرة",
    "description": "2.0 Channel - بلوتوث - USB - SD/MMC - راديو FM - ريموت. اسأل عن السعر والتوفر.",
    "image": "product-241.webp"
  },
  {
    "name": "صب لافا ST-414 أحمر قطعتين",
    "category": "السماعات الكبيرة",
    "description": "بلوتوث - USB - ريموت كنترول. اسأل عن السعر والتوفر.",
    "image": "product-242.webp"
  },
  {
    "name": "صب زيرو ZR8600 ‏2.1 مضيء",
    "category": "السماعات الكبيرة",
    "description": "2.1 Stereo Speaker - USB - SD/MMC - بلوتوث. اسأل عن السعر والتوفر.",
    "image": "product-225.webp"
  },
  {
    "name": "صب زيرو ZR5500 قطعتين",
    "category": "السماعات الكبيرة",
    "description": "2.0 Channel Speaker - ريموت كنترول. اسأل عن السعر والتوفر.",
    "image": "product-226.webp"
  },
  {
    "name": "صب جاما GT-4900 قطعتين",
    "category": "السماعات الكبيرة",
    "description": "Sound System - Powerful Bass. اسأل عن السعر والتوفر.",
    "image": "product-227.webp"
  },
  {
    "name": "صب زيرو ZR5400 قطعتين",
    "category": "السماعات الكبيرة",
    "description": "2.0 Channel Speaker - ريموت كنترول. اسأل عن السعر والتوفر.",
    "image": "product-228.webp"
  },
  {
    "name": "صب لافا ST-110",
    "category": "السماعات الكبيرة",
    "description": "بلوتوث - USB - راديو FM. اسأل عن السعر والتوفر.",
    "image": "product-229.webp"
  },
  {
    "name": "صب زيرو ZR5420S",
    "category": "السماعات الكبيرة",
    "description": "1.0 Channel Speaker - ريموت كنترول. اسأل عن السعر والتوفر.",
    "image": "product-230.webp"
  },
  {
    "name": "صب زيرو ZR808S ‏8 بوصة مضيء",
    "category": "السماعات الكبيرة",
    "description": "Portable Mini Speaker - بطارية 3000mAh - مايك سلكي - إضاءة ملونة. اسأل عن السعر والتوفر.",
    "image": "product-231.webp"
  },
  {
    "name": "صب جاما GT-8 بارتي مضيء",
    "category": "السماعات الكبيرة",
    "description": "Party Speaker - USB - AUX - إضاءة زرقاء. اسأل عن السعر والتوفر.",
    "image": "product-232.webp"
  },
  {
    "name": "صب زيرو ZR-805S ‏8 بوصة مضيء",
    "category": "السماعات الكبيرة",
    "description": "RGB Colorful Lights - مايك وريموت - USB - AUX. اسأل عن السعر والتوفر.",
    "image": "product-233.webp"
  },
  {
    "name": "صب زيرو ZR-3010 ‏2.1",
    "category": "السماعات الكبيرة",
    "description": "2.1 Stereo Speaker - بلوتوث - USB - SD/MMC - ريموت. اسأل عن السعر والتوفر.",
    "image": "product-216.webp"
  },
  {
    "name": "صب زيرو ZR-3050 ‏2.1",
    "category": "السماعات الكبيرة",
    "description": "2.1 Stereo Speaker - بلوتوث - USB - SD/MMC - ريموت. اسأل عن السعر والتوفر.",
    "image": "product-217.webp"
  },
  {
    "name": "صب زيرو ZR-3040 ‏2.1",
    "category": "السماعات الكبيرة",
    "description": "2.1 Stereo Speaker - بلوتوث - USB - SD/MMC - ريموت. اسأل عن السعر والتوفر.",
    "image": "product-218.webp"
  },
  {
    "name": "صب زيرو ZR9000 ‏3.1 برجي",
    "category": "السماعات الكبيرة",
    "description": "3.1 Stereo Speaker - سماعتين برجيتين - بلوتوث - USB - SD/MMC. اسأل عن السعر والتوفر.",
    "image": "product-219.webp"
  },
  {
    "name": "صب جاما GT-5520 ‏2.1 مضيء",
    "category": "السماعات الكبيرة",
    "description": "Multimedia Speaker - بلوتوث - إضاءة ملونة - ريموت. اسأل عن السعر والتوفر.",
    "image": "product-220.webp"
  },
  {
    "name": "صب جاما GT-6100 قطعتين مضيء",
    "category": "السماعات الكبيرة",
    "description": "Party Speaker - بلوتوث - USB - TF - إضاءة ملونة. اسأل عن السعر والتوفر.",
    "image": "product-221.webp"
  },
  {
    "name": "بادة ماوس زيرو جل لراحة اليد",
    "category": "إكسسوارات",
    "description": "Mouse Pad with Gel Wrist Support - مسند جل لراحة المعصم. اسأل عن السعر والتوفر.",
    "image": "product-222.webp"
  },
  {
    "name": "صب فانتوم PH10200 قطعتين مضيء",
    "category": "السماعات الكبيرة",
    "description": "Professional Speaker - بلوتوث - USB/SD - راديو FM - ريموت. اسأل عن السعر والتوفر.",
    "image": "product-223.webp"
  },
  {
    "name": "صب فانتوم PH-9090 قطعتين",
    "category": "السماعات الكبيرة",
    "description": "بلوتوث - USB/SD - راديو FM - ريموت. اسأل عن السعر والتوفر.",
    "image": "product-224.webp"
  },
  {
    "name": "صب زيرو ZR5700 قطعتين",
    "category": "السماعات الكبيرة",
    "description": "2.0 Channel - بلوتوث - USB - SD/MMC - ريموت. اسأل عن السعر والتوفر.",
    "image": "product-207.webp"
  },
  {
    "name": "صب زيرو ZR4820 قطعتين",
    "category": "السماعات الكبيرة",
    "description": "2.0 Channel - بلوتوث - USB - SD/MMC - ريموت. اسأل عن السعر والتوفر.",
    "image": "product-208.webp"
  },
  {
    "name": "صب هامر H-5000 قطعتين",
    "category": "السماعات الكبيرة",
    "description": "Professional Speaker - بلوتوث - USB - ريموت. اسأل عن السعر والتوفر.",
    "image": "product-209.webp"
  },
  {
    "name": "سماعة زيرو اسطوانية بلوتوث 5 بوصة",
    "category": "السماعات الكبيرة",
    "description": "بلوتوث - MP3 - راديو - SD Card - USB. اسأل عن السعر والتوفر.",
    "image": "product-210.webp"
  },
  {
    "name": "صب زيرو ZR5850 قطعتين",
    "category": "السماعات الكبيرة",
    "description": "2.0 Channel - بلوتوث - USB - SD/MMC - ريموت. اسأل عن السعر والتوفر.",
    "image": "product-211.webp"
  },
  {
    "name": "صب زيرو ZR5800 قطعتين",
    "category": "السماعات الكبيرة",
    "description": "2.0 Channel - بلوتوث - USB - SD/MMC - ريموت. اسأل عن السعر والتوفر.",
    "image": "product-212.webp"
  },
  {
    "name": "صب زيرو ZR5820 قطعتين",
    "category": "السماعات الكبيرة",
    "description": "2.0 Channel - بلوتوث - USB - SD/MMC - ريموت. اسأل عن السعر والتوفر.",
    "image": "product-213.webp"
  },
  {
    "name": "صب زيرو ZR-3030 ‏2.1",
    "category": "السماعات الكبيرة",
    "description": "2.1 Stereo Speaker - ريموت كنترول. اسأل عن السعر والتوفر.",
    "image": "product-214.webp"
  },
  {
    "name": "صب زيرو ZR-3020 ‏2.1",
    "category": "السماعات الكبيرة",
    "description": "2.1 Stereo Speaker - USB - SD/MMC - ريموت. اسأل عن السعر والتوفر.",
    "image": "product-215.webp"
  },
  {
    "name": "صب لافا Beat Box 10100 مضيء",
    "category": "السماعات الكبيرة",
    "description": "إضاءة ملونة - مايك وريموت. اسأل عن السعر والتوفر.",
    "image": "product-199.webp"
  },
  {
    "name": "صب جاما GT-410",
    "category": "السماعات الكبيرة",
    "description": "Party Speaker - USB - TF - AUX - بطارية. اسأل عن السعر والتوفر.",
    "image": "product-200.webp"
  },
  {
    "name": "بادة ماوس زيرو MS-WT-5 مضيئة",
    "category": "إكسسوارات",
    "description": "Gaming Mouse Pad RGB - إضاءة 7 ألوان 14 وضع - USB Plug and Play. اسأل عن السعر والتوفر.",
    "image": "product-201.webp"
  },
  {
    "name": "صب زيرو ZR-13000 ‏2.1 برجي",
    "category": "السماعات الكبيرة",
    "description": "2.1 Stereo Speaker - سماعتين برج + صب - USB - SD/MMC. اسأل عن السعر والتوفر.",
    "image": "product-202.webp"
  },
  {
    "name": "صب زيرو ZR-14000 ‏2.1 برجي مضيء",
    "category": "السماعات الكبيرة",
    "description": "2.1 Stereo Speaker - سماعتين برج + صب مضيء - USB - SD/MMC. اسأل عن السعر والتوفر.",
    "image": "product-203.webp"
  },
  {
    "name": "صب زيرو ZR4740 قطعتين",
    "category": "السماعات الكبيرة",
    "description": "2.0 Channel - بلوتوث - USB - SD/MMC - ريموت. اسأل عن السعر والتوفر.",
    "image": "product-204.webp"
  },
  {
    "name": "صب زيرو ZR5600 قطعتين",
    "category": "السماعات الكبيرة",
    "description": "2.0 Channel - بلوتوث - USB - SD/MMC - ريموت. اسأل عن السعر والتوفر.",
    "image": "product-205.webp"
  },
  {
    "name": "صب زيرو ZR4810 قطعتين",
    "category": "السماعات الكبيرة",
    "description": "2.0 Channel - بلوتوث - USB - SD/MMC - ريموت. اسأل عن السعر والتوفر.",
    "image": "product-206.webp"
  },
  {
    "name": "صب زيرو ZR-680S مضيء",
    "category": "السماعات الكبيرة",
    "description": "إضاءة ملونة - مايك - بلوتوث وUSB. اسأل عن السعر والتوفر.",
    "image": "product-190.webp"
  },
  {
    "name": "صب زيرو ZR-690S مضيء",
    "category": "السماعات الكبيرة",
    "description": "سماعتين بإضاءة ملونة - مايك - بلوتوث وUSB. اسأل عن السعر والتوفر.",
    "image": "product-191.webp"
  },
  {
    "name": "صب فانتوم PH-4450S أزرق",
    "category": "السماعات الكبيرة",
    "description": "بلوتوث - USB/SD - راديو FM - ريموت. اسأل عن السعر والتوفر.",
    "image": "product-192.webp"
  },
  {
    "name": "صب زيرو 4000 ذهبي",
    "category": "السماعات الكبيرة",
    "description": "1.0 Channel - بلوتوث - USB - SD/MMC - راديو FM - ريموت. اسأل عن السعر والتوفر.",
    "image": "product-193.webp"
  },
  {
    "name": "صب زيرو ZR6700 SD قطعتين",
    "category": "السماعات الكبيرة",
    "description": "2.0 Stereo - قدرة 30W - سماعة 5 بوصة ×2. اسأل عن السعر والتوفر.",
    "image": "product-194.webp"
  },
  {
    "name": "صب زيرو ZR4900 SD",
    "category": "السماعات الكبيرة",
    "description": "1.0 Channel - بلوتوث - USB/SD - ريموت. اسأل عن السعر والتوفر.",
    "image": "product-195.webp"
  },
  {
    "name": "صب لافا Beat Box 10200 مضيء",
    "category": "السماعات الكبيرة",
    "description": "إضاءة ملونة - مايك وريموت - بلوتوث وUSB. اسأل عن السعر والتوفر.",
    "image": "product-196.webp"
  },
  {
    "name": "صب لافا Beat Box 12100 مضيء",
    "category": "السماعات الكبيرة",
    "description": "إضاءة ملونة - مايك وريموت - بلوتوث وUSB. اسأل عن السعر والتوفر.",
    "image": "product-197.webp"
  },
  {
    "name": "صب زيرو ZR4100S",
    "category": "السماعات الكبيرة",
    "description": "1.0 Channel - بلوتوث - USB - SD/MMC - ريموت. اسأل عن السعر والتوفر.",
    "image": "product-198.webp"
  },
  {
    "name": "صب زيرو ZR10350 قطعتين",
    "category": "السماعات الكبيرة",
    "description": "2.0 Channel - بلوتوث - USB - SD - ريموت. اسأل عن السعر والتوفر.",
    "image": "product-181.webp"
  },
  {
    "name": "صب زيرو ZR15000 ‏2.1 مضيء",
    "category": "السماعات الكبيرة",
    "description": "2.1 Stereo Speaker - إضاءة ملونة - USB - SD/MMC - ريموت. اسأل عن السعر والتوفر.",
    "image": "product-182.webp"
  },
  {
    "name": "صب جاما GT-10800 قطعتين مضيء",
    "category": "السماعات الكبيرة",
    "description": "Party Speaker - بلوتوث - USB - TF - AUX - بطارية. اسأل عن السعر والتوفر.",
    "image": "product-183.webp"
  },
  {
    "name": "صب زيرو ZR10750 قطعتين مضيء",
    "category": "السماعات الكبيرة",
    "description": "2.0 Channel - إضاءة - ريموت كنترول. اسأل عن السعر والتوفر.",
    "image": "product-184.webp"
  },
  {
    "name": "صب زيرو ZR10800 ذهبي قطعتين مضيء",
    "category": "السماعات الكبيرة",
    "description": "2.0 Channel - بلوتوث - USB - إضاءة ملونة - ريموت. اسأل عن السعر والتوفر.",
    "image": "product-185.webp"
  },
  {
    "name": "صب زيرو ZR10900 قطعتين مضيء",
    "category": "السماعات الكبيرة",
    "description": "2.0 Channel - إضاءة ملونة - ريموت كنترول. اسأل عن السعر والتوفر.",
    "image": "product-186.webp"
  },
  {
    "name": "صب لافا ST-1018 قطعتين",
    "category": "السماعات الكبيرة",
    "description": "بلوتوث - USB - SD/MMC - ريموت كنترول. اسأل عن السعر والتوفر.",
    "image": "product-187.webp"
  },
  {
    "name": "صب زيرو ZR10500 قطعتين مضيء",
    "category": "السماعات الكبيرة",
    "description": "2.0 Channel - بلوتوث - USB - SD/MMC - ريموت. اسأل عن السعر والتوفر.",
    "image": "product-188.webp"
  },
  {
    "name": "صب زيرو ZR12600 كبير مضيء",
    "category": "السماعات الكبيرة",
    "description": "2.0 Channel - إضاءة ملونة - ريموت كنترول. اسأل عن السعر والتوفر.",
    "image": "product-189.webp"
  },
  {
    "name": "صب زيرو ZR10200 SD كبير",
    "category": "السماعات الكبيرة",
    "description": "سماعة كبيرة 1.0 Channel - ريموت كنترول. اسأل عن السعر والتوفر.",
    "image": "product-172.webp"
  },
  {
    "name": "صب فانتوم PH-4400 قطعتين",
    "category": "السماعات الكبيرة",
    "description": "بلوتوث - USB/SD - راديو FM - ريموت. اسأل عن السعر والتوفر.",
    "image": "product-173.webp"
  },
  {
    "name": "صب زيرو ZR-801S ‏8 بوصة ×3",
    "category": "السماعات الكبيرة",
    "description": "Multi-Media Speaker - بطارية 3600mAh - مايك وريموت. اسأل عن السعر والتوفر.",
    "image": "product-174.webp"
  },
  {
    "name": "صب لافا Beat Box 8800 مضيء",
    "category": "السماعات الكبيرة",
    "description": "إضاءة ملونة - مايك وريموت - USB. اسأل عن السعر والتوفر.",
    "image": "product-175.webp"
  },
  {
    "name": "صب زيرو ترولي 8×2 بوصة مضيء",
    "category": "السماعات الكبيرة",
    "description": "Wireless Outdoor Speaker - 12000W PMPO - يد ترولي وعجل. اسأل عن السعر والتوفر.",
    "image": "product-176.webp"
  },
  {
    "name": "صب فانتوم PH-600 قطعتين",
    "category": "السماعات الكبيرة",
    "description": "بلوتوث - USB/SD - راديو FM - ريموت وأريال. اسأل عن السعر والتوفر.",
    "image": "product-177.webp"
  },
  {
    "name": "صب زيرو ZR5780 D قطعتين",
    "category": "السماعات الكبيرة",
    "description": "2.0 Channel - بلوتوث - USB - SD/MMC - ريموت. اسأل عن السعر والتوفر.",
    "image": "product-178.webp"
  },
  {
    "name": "صب جاما GT-9400 قطعتين مضيء",
    "category": "السماعات الكبيرة",
    "description": "Party Speaker - بلوتوث - USB - TF - FM - AUX. اسأل عن السعر والتوفر.",
    "image": "product-179.webp"
  },
  {
    "name": "صب جاما GT-9500 قطعتين مضيء",
    "category": "السماعات الكبيرة",
    "description": "Party Speaker - بلوتوث - USB - TF - FM - AUX. اسأل عن السعر والتوفر.",
    "image": "product-180.webp"
  },
  {
    "name": "بنسة أرجيهات برتقالي",
    "category": "راوترات وشبكات",
    "description": "Dual-Modular Crimping Tool - قص وتقشير وكبس نوعين أرجيهات. اسأل عن السعر والتوفر.",
    "image": "product-169.webp"
  },
  {
    "name": "بادة ماوس جيمينج GAMMA B-350 مضيئة",
    "category": "إكسسوارات",
    "description": "RGB Gaming Mouse Pad - إضاءة 7 ألوان 14 وضع - USB Plug and Play. اسأل عن السعر والتوفر.",
    "image": "product-170.webp"
  },
  {
    "name": "كابل DisplayPort أسود",
    "category": "الكابلات",
    "description": "كابل DisplayPort للشاشات. اسأل عن السعر والتوفر.",
    "image": "product-171.webp"
  },
  {
    "name": "بادة ماوس ببجي كبيرة",
    "category": "إكسسوارات",
    "description": "Mouse Pad ببجي مقاس 30*70 - سطح ناعم للجيمينج. اسأل عن السعر والتوفر.",
    "image": "product-162.webp"
  },
  {
    "name": "كيبورد استيراد سلكي",
    "category": "كيبوردات",
    "description": "كيبورد استيراد متنوع وفيه منه أشكال. اسأل عن السعر والتوفر.",
    "image": "product-163.webp"
  },
  {
    "name": "اسبراي منظف AKAI أزرق",
    "category": "إكسسوارات",
    "description": "Video Cleaner - ينضف ويجف بسرعة من غير ما يسيب أثر. اسأل عن السعر والتوفر.",
    "image": "product-164.webp"
  },
  {
    "name": "لفة سلك كاميرات ZVISION RG174 ‏100 متر",
    "category": "كاميرات مراقبة",
    "description": "RG174/U Coaxial Cable - 100 متر. اسأل عن السعر والتوفر.",
    "image": "product-165.webp"
  },
  {
    "name": "علبة أرجيهات 3Com ‏100 قطعة",
    "category": "راوترات وشبكات",
    "description": "Modular Plugs RJ-45 - CAT.6e - 100 قطعة. اسأل عن السعر والتوفر.",
    "image": "product-166.webp"
  },
  {
    "name": "لفة سلك كاميرات ZVISION RG59 ‏100 متر",
    "category": "كاميرات مراقبة",
    "description": "RG59 Coaxial Cable - 100 متر - نحاس 100%. اسأل عن السعر والتوفر.",
    "image": "product-167.webp"
  },
  {
    "name": "بادة ماوس خريطة العالم كبيرة",
    "category": "إكسسوارات",
    "description": "Mouse Pad خريطة العالم مقاس 30*70 - سطح ناعم. اسأل عن السعر والتوفر.",
    "image": "product-168.webp"
  },
  {
    "name": "ماوس LAVA ST-2 سلكي",
    "category": "ماوسات",
    "description": "Optical Mouse - 1000 DPI - USB. اسأل عن السعر والتوفر.",
    "image": "product-153.webp"
  },
  {
    "name": "ماوس وايرلس HP x7800",
    "category": "ماوسات",
    "description": "Wireless Mouse 2.4GHz - 4 أزرار - Micro Receiver. اسأل عن السعر والتوفر.",
    "image": "product-154.webp"
  },
  {
    "name": "ماوس وايرلس GAMMA M-71 أصفر",
    "category": "ماوسات",
    "description": "Wireless Mouse 2.4GHz. اسأل عن السعر والتوفر.",
    "image": "product-155.webp"
  },
  {
    "name": "مشترك كهرباء HAMMER 3 عين",
    "category": "مشتركات",
    "description": "مشترك 3 عين بمفتاح تشغيل. اسأل عن السعر والتوفر.",
    "image": "product-156.webp"
  },
  {
    "name": "باور سبلاي كاميرات ZVISION 12V 30A",
    "category": "كاميرات مراقبة",
    "description": "CCTV Power Supply 12V30A - حماية من الجهد والحرارة. اسأل عن السعر والتوفر.",
    "image": "product-157.webp"
  },
  {
    "name": "مشترك كهرباء ملون بمنافذ USB",
    "category": "مشتركات",
    "description": "مشترك متعدد بمنافذ USB - خامة خفيفة ضد الحريق. اسأل عن السعر والتوفر.",
    "image": "product-158.webp"
  },
  {
    "name": "مشترك كهرباء ZERO 4 عين 1.5 متر",
    "category": "مشتركات",
    "description": "مشترك 4 عين - سلك 1.5 متر - ضمان استبدال. اسأل عن السعر والتوفر.",
    "image": "product-159.webp"
  },
  {
    "name": "مشترك كهرباء ZERO ZR-30 بمنافذ USB",
    "category": "مشتركات",
    "description": "Extension Socket - مفاتيح منفصلة - منافذ USB. اسأل عن السعر والتوفر.",
    "image": "product-160.webp"
  },
  {
    "name": "مشترك كهرباء ZERO ZR-26 ملون USB وType-C",
    "category": "مشتركات",
    "description": "مشترك ملون - منافذ USB وType-C - MAX 10A. اسأل عن السعر والتوفر.",
    "image": "product-161.webp"
  },
  {
    "name": "ستاند لابتوب ألومنيوم قابل للطي",
    "category": "إكسسوارات",
    "description": "Laptop Stand - حامل لابتوب قابل للطي والتعديل. اسأل عن السعر والتوفر.",
    "image": "product-146.webp"
  },
  {
    "name": "بادة ماوس Zero Hunter رمادي",
    "category": "إكسسوارات",
    "description": "Gaming Mouse Pad - Wild Wolf - سطح دقيق للجيمينج. اسأل عن السعر والتوفر.",
    "image": "product-147.webp"
  },
  {
    "name": "بادة ماوس Razer A-11",
    "category": "إكسسوارات",
    "description": "Gaming Mouse Pad - Silk-Gliding. اسأل عن السعر والتوفر.",
    "image": "product-148.webp"
  },
  {
    "name": "بادة ماوس Win 2 X-7",
    "category": "إكسسوارات",
    "description": "Mouse Pad X-7 - Razer Mantis. اسأل عن السعر والتوفر.",
    "image": "product-149.webp"
  },
  {
    "name": "أدبتر 12 فولت 2 أمبير",
    "category": "شواحن وأدبترات",
    "description": "أدبتر استيراد 12/2. اسأل عن السعر والتوفر.",
    "image": "product-150.webp"
  },
  {
    "name": "ماوس وايرلس LG LGC-CMU02",
    "category": "ماوسات",
    "description": "ماوس وايرلس صامت - مدى 10 متر - Noiseless Wireless Optical. اسأل عن السعر والتوفر.",
    "image": "product-151.webp"
  },
  {
    "name": "وصلة تطويل USB على كابل نت Zero",
    "category": "الكابلات",
    "description": "USB RJ45 Extension Adapter - تطويل USB بكابل نت لحد 150 قدم. اسأل عن السعر والتوفر.",
    "image": "product-152.webp"
  },
  {
    "name": "كيبورد جيمينج GAMMA مضيء",
    "category": "كيبوردات",
    "description": "Gaming Keyboard RGB - إضاءة ملونة - USB. اسأل عن السعر والتوفر.",
    "image": "product-138.webp"
  },
  {
    "name": "كيبورد Zero ZR-200",
    "category": "كيبوردات",
    "description": "USB Game Keyboard - عربي وإنجليزي. اسأل عن السعر والتوفر.",
    "image": "product-139.webp"
  },
  {
    "name": "كيبورد Zero ZR-2608",
    "category": "كيبوردات",
    "description": "كيبورد USB - عربي وإنجليزي. اسأل عن السعر والتوفر.",
    "image": "product-140.webp"
  },
  {
    "name": "طقم كيبورد وماوس Zero ZR-5906",
    "category": "كيبوردات",
    "description": "Keyboard And Mouse Combo - وايرلس. اسأل عن السعر والتوفر.",
    "image": "product-141.webp"
  },
  {
    "name": "طقم كيبورد وماوس Zero ZR-5608",
    "category": "كيبوردات",
    "description": "Keyboard And Mouse Combo - مالتي ميديا USB. اسأل عن السعر والتوفر.",
    "image": "product-142.webp"
  },
  {
    "name": "كيبورد VESTAFUTURE KB-47021",
    "category": "كيبوردات",
    "description": "كيبورد USB - زراير جيمينج خضرا. اسأل عن السعر والتوفر.",
    "image": "product-143.webp"
  },
  {
    "name": "ماوس LAVA ST-4",
    "category": "ماوسات",
    "description": "Optical Mouse USB - 1200 DPI. اسأل عن السعر والتوفر.",
    "image": "product-144.webp"
  },
  {
    "name": "ماوس جيمينج HP m100",
    "category": "ماوسات",
    "description": "Gaming Mouse USB - إضاءة زرقا. اسأل عن السعر والتوفر.",
    "image": "product-145.webp"
  },
  {
    "name": "اسبراي منظف AKAI للكونتاكت",
    "category": "إكسسوارات",
    "description": "Lubricant Contact Cleaner - ينضف ويمنع الصدأ. اسأل عن السعر والتوفر.",
    "image": "product-130.webp"
  },
  {
    "name": "مشترك راك ZVISION ‏PDU",
    "category": "مشتركات",
    "description": "PDU لكبائن 19 بوصة - بمفتاح تشغيل. اسأل عن السعر والتوفر.",
    "image": "product-131.webp"
  },
  {
    "name": "بادة ماوس كبيرة سودا",
    "category": "إكسسوارات",
    "description": "Mouse Pad كبيرة مقاس 30*80 - سطح ناعم. اسأل عن السعر والتوفر.",
    "image": "product-132.webp"
  },
  {
    "name": "لفة سلك RG174 ‏200 ياردة",
    "category": "كاميرات مراقبة",
    "description": "RG 174 - RVVB 2x0.4 - 75 OHM. اسأل عن السعر والتوفر.",
    "image": "product-133.webp"
  },
  {
    "name": "استيكر حروف عربي للكيبورد أسود",
    "category": "إكسسوارات",
    "description": "Arabic Keyboard Layout Stickers. اسأل عن السعر والتوفر.",
    "image": "product-134.webp"
  },
  {
    "name": "استيكر حروف عربي SKY TECH للكيبورد",
    "category": "إكسسوارات",
    "description": "Arabic Keyboard Stickers - عربي وإنجليزي. اسأل عن السعر والتوفر.",
    "image": "product-135.webp"
  },
  {
    "name": "دراعين GAMMA ‏USB للكمبيوتر",
    "category": "دراعات",
    "description": "USB Oppose Pad - دراعين في علبة واحدة. اسأل عن السعر والتوفر.",
    "image": "product-136.webp"
  },
  {
    "name": "دراعين Zero ZR-6001 ‏USB",
    "category": "دراعات",
    "description": "Double Gamepad - دراعين بأنالوج. اسأل عن السعر والتوفر.",
    "image": "product-137.webp"
  },
  {
    "name": "شنطة ظهر لابتوب Smile 2004 زرقاء",
    "category": "شنط لابتوب",
    "description": "شنطة ظهر للابتوب موديل 2004 - يوجد منها ألوان. اسأل عن السعر والتوفر.",
    "image": "product-306.webp"
  },
  {
    "name": "شنطة ظهر لابتوب Smile مشجرة زرقاء",
    "category": "شنط لابتوب",
    "description": "شنطة ظهر للابتوب - يوجد منها ألوان. اسأل عن السعر والتوفر.",
    "image": "product-307.webp"
  },
  {
    "name": "باده بمسند طبي",
    "category": "بادات",
    "description": "باده بمسند طبي زيرو",
    "image": "new-product-1798185745868.webp"
  }
];

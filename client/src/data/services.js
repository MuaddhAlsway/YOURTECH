export const services = [
  {
    id: 'web-development', number: '01', example: 'trq',
    ar: { title: 'تطوير المواقع', category: 'حضورك الرقمي', description: 'نصمّم ونطوّر مواقع سريعة ومتجاوبة تعكس هويّتك وتسهّل وصول عملائك لك.',
      audience: 'للشركات اللي تحتاج تعرّف بخدماتها وتستقبل طلبات العملاء.', problem: 'زوارك ما يلقون معلوماتك أو طريقة التواصل بسهولة.',
      outputs: ['خريطة للموقع', 'صفحات متجاوبة', 'نموذج تواصل'], question: 'أقدر أحدّث المحتوى بنفسي؟', answer: 'نقدر نضيف نظام إدارة محتوى إذا كان ضمن نطاق المشروع.' },
    en: { title: 'Web Development', category: 'Digital presence', description: 'We build responsive websites that express your brand and help customers reach you.',
      audience: 'Businesses introducing services and collecting enquiries.', problem: 'Visitors struggle to find information or get in touch.',
      outputs: ['Site map', 'Responsive pages', 'Enquiry form'], question: 'Can I edit the content?', answer: 'We can include a content management system in the scope.' }
  },
  {
    id: 'ui-ux-design', number: '02', example: 'lakum',
    ar: { title: 'تجربة المستخدم والواجهات', category: 'التصميم', description: 'نبحث احتياجات عملائك ونصمّم واجهات تساعدهم ينجزون مهامهم بسهولة.',
      audience: 'للفرق اللي تطوّر منتج جديد أو تحسّن منتج قائم.', problem: 'خطوات كثيرة أو واجهات مو واضحة تعطل المستخدم.',
      outputs: ['رحلات المستخدم', 'مخططات للواجهات', 'نموذج تفاعلي'], question: 'هل التصميم يشمل البرمجة؟', answer: 'نحدّد التطوير كبند مستقل إذا احتجته.' },
    en: { title: 'UI/UX Design', category: 'Design', description: 'We study how your customers work and design interfaces that make tasks easier.',
      audience: 'Teams launching or improving a product.', problem: 'Confusing screens and extra steps interrupt key tasks.',
      outputs: ['User journeys', 'Wireframes', 'Interactive prototype'], question: 'Does design include coding?', answer: 'We scope implementation separately if needed.' }
  },
  {
    id: 'ecommerce', number: '03', example: 'fashion',
    ar: { title: 'التجارة الإلكترونية', category: 'البيع الرقمي', description: 'نبني متاجر تسهّل على عملائك اكتشاف المنتجات واختيارها وإتمام الشراء.',
      audience: 'للعلامات اللي تبيع منتجاتها أونلاين.', problem: 'العميل يحتار بين الخيارات أو يواجه صعوبة عند الدفع.',
      outputs: ['كتالوج منتجات', 'سلّة وتسلسل دفع', 'إدارة الطلبات'], question: 'وش خيارات الدفع والشحن؟', answer: 'نراجع مزوّديك ومتطلبات الربط قبل اعتماد العرض.' },
    en: { title: 'E-commerce', category: 'Online retail', description: 'We build stores that help shoppers discover products, compare options and check out.',
      audience: 'Brands selling products online.', problem: 'Customers struggle to choose products or complete a purchase.',
      outputs: ['Product catalogue', 'Cart and checkout', 'Order management'], question: 'Which payment and shipping providers can I use?', answer: 'We review your providers and integration needs before quoting.' }
  },
  {
    id: 'saas-software', number: '04', example: 'table',
    ar: { title: 'الأنظمة والتطبيقات', category: 'أنظمة الأعمال', description: 'نطوّر حلول مخصّصة لإدارة عملياتك وتسهيل المهام المتكرّرة.',
      audience: 'للفرق اللي تدير حجوزات أو طلبات أو عمليات داخلية.', problem: 'تكرار الإدخال وتشتّت البيانات بين أكثر من أداة.',
      outputs: ['تصميم سير العمل', 'لوحة تحكّم', 'صلاحيات للمستخدمين'], question: 'تقدرون تربطون النظام بأدواتنا؟', answer: 'نراجع واجهات الربط والصلاحيات ونحدّد المتاح ضمن العرض.' },
    en: { title: 'Systems & Applications', category: 'Business systems', description: 'We develop custom software to manage operations and streamline recurring tasks.',
      audience: 'Teams managing bookings, orders or internal operations.', problem: 'Repeated data entry and information split between tools.',
      outputs: ['Workflow design', 'Dashboard', 'User permissions'], question: 'Can it connect to existing tools?', answer: 'We review integration options and permissions before confirming scope.' }
  }
]

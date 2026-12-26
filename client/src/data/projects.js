import fashionImage from '../assets/projects/optimized/Fashion.webp';
import tableImage from '../assets/projects/optimized/TheTable.webp';
import mustangImage from '../assets/projects/optimized/MustangGarage.webp';
import trqImage from '../assets/projects/optimized/TRQSTUDIOCOVER.webp';
import lakumImage from '../assets/projects/optimized/lakumCover.webp';
import tdImage from '../assets/projects/td.jpeg';
import authorImage from '../assets/projects/optimized/Authur.webp';
import muImage from '../assets/projects/optimized/MUcommarance.webp';


const projectLibrary = [
  { id: 'fashion', title: 'FASHION', image: fashionImage, url: 'https://fashion-clientsiding-ten.vercel.app/', en: { category: 'E-COMMERCE / DIGITAL EXPERIENCE', tagline: 'Commerce meets editorial.', description: 'A full-stack fashion commerce platform combining shopping, storytelling, and digital operations.' }, ar: { category: 'التجارة الإلكترونية / التجارب الرقمية', tagline: 'حيث تلتقي التجارة بالإبداع.', description: 'منصة تجارة إلكترونية متكاملة تجمع بين التسوق والمحتوى والعمليات الرقمية.' } },
  { id: 'table', title: 'THE TABLE', image: tableImage, url: 'https://the-table-khaki.vercel.app/', en: { category: 'HOSPITALITY / DIGITAL ORDERING', tagline: 'A new way to dine.', description: 'A digital restaurant experience for menus, ordering, reservations, and connected operations.' }, ar: { category: 'الضيافة / الطلب الرقمي', tagline: 'طريقة جديدة للطعام.', description: 'تجربة مطعم رقمية تشمل القائمة والطلب والحجز والعمليات المتصلة.' } },
  { id: 'mustang', title: 'MUSTANG GARAGE', image: mustangImage, url: 'https://mustange-era.vercel.app/', en: { category: 'AUTOMOTIVE / DIGITAL EXPERIENCE', tagline: 'Engineered for the extraordinary.', description: 'An immersive automotive platform for rare cars, editorial stories, and premium digital experiences.' }, ar: { category: 'السيارات / التجارب الرقمية', tagline: 'صُمم لعشاق التميز.', description: 'منصة سيارات غامرة للسيارات النادرة والقصص التحريرية والتجارب الرقمية المميزة.' } },
  { id: 'trq', title: 'TRQ STUDIO', image: trqImage, url: 'https://trqstudio.com/', en: { category: 'INTERIOR DESIGN', tagline: 'Spaces with a point of view.', description: 'An elegant platform for interior projects and design services.' }, ar: { category: 'التصميم الداخلي', tagline: 'مساحات برؤية واضحة.', description: 'منصة أنيقة لمشاريع وخدمات التصميم الداخلي.' } },
  { id: 'lakum', title: 'LAKUM ARTSPACE', image: lakumImage, url: 'https://lakumartspace.com/', en: { category: 'ARTS / CULTURE', tagline: 'Culture made discoverable.', description: 'A platform for exhibitions, events, and artistic content.' }, ar: { category: 'الفنون / الثقافة', tagline: 'ثقافة يسهل اكتشافها.', description: 'منصة للمعارض والفعاليات والمحتوى الفني.' } },
  { id: 'td', title: 'TD LOGISTICS', image: tdImage, url: 'https://tdlogistics.co/', en: { category: 'LOGISTICS', tagline: 'Movement, made clear.', description: 'A digital platform for logistics services and customer enquiries.' }, ar: { category: 'الخدمات اللوجستية', tagline: 'حركة أكثر وضوحاً.', description: 'منصة رقمية للخدمات اللوجستية وطلبات العملاء.' } },
  { id: 'author', title: 'AUTHOR FSK', image: authorImage, url: 'https://authorfsk.com/', en: { category: 'EDITORIAL / PERSONAL BRAND', tagline: 'A personal world in words.', description: 'A personal website for writing, books, and literary identity.' }, ar: { category: 'تحرير / هوية شخصية', tagline: 'عالم شخصي من الكلمات.', description: 'موقع شخصي للكتابة والمؤلفات والهوية الأدبية.' } },
  { id: 'mu', title: 'MU', image: muImage, url: 'https://mu-commerce-frontend.pages.dev/', en: { category: 'DIGITAL EXPERIENCE', tagline: 'A new visual language.', description: 'An experimental digital experience from the YourTech archive.' }, ar: { category: 'تجربة رقمية', tagline: 'لغة بصرية جديدة.', description: 'تجربة رقمية تجريبية من أرشيف يورتيك.' } },
];

const ordered = [
  projectLibrary[3],
  projectLibrary[0],
  projectLibrary[2],
  projectLibrary[1],
  projectLibrary[5],
  projectLibrary[4],
  projectLibrary[7],
  projectLibrary[6],
];

const cases = {
  fashion: ['ecommerce','كيف نجمع قصة العلامة مع التسوّق؟','How can brand storytelling and shopping share one experience?'],
  table: ['saas-software','كيف نربط قائمة المطعم بالطلبات والحجوزات؟','How can guests move from the menu to ordering or booking?'],
  mustang: ['web-development','كيف نعرض تفاصيل السيارات النادرة وقصصها؟','How can visitors explore rare cars and their stories?'],
  trq: ['web-development','كيف نعرض مشاريع التصميم الداخلي مع خدمات الاستوديو؟','How can a studio present its spaces alongside its services?'],
  lakum: ['ui-ux-design','كيف يكتشف الزائر المعارض والفعاليات بسهولة؟','How can visitors discover exhibitions and events?'],
  td: ['web-development','كيف ينتقل العميل من فهم خدمات النقل إلى الاستفسار؟','How can customers move from logistics services to an enquiry?'],
  author: ['web-development','كيف نجمع الكتب والكتابات في هوية شخصية؟','How can books and writing share one author identity?'],
  mu: ['ui-ux-design','كيف نقدّم تجربة بصرية مختلفة للمنتجات؟','How can products be presented in a distinct visual language?']
}
export const projects = ordered.filter(item => item.published !== false).map(item => {
  const [service, ar, en] = cases[item.id]
  return { ...item, service, challenge: {ar, en}, demo: item.id === 'mu' }
})

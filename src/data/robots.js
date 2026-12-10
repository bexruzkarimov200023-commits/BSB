export const robots = [
  {
    id: 'atlas',
    name: 'Atlas',
    category: 'Gumanoid',
    categoryKey: 'gumanoid',
    tagline: 'Har qanday vazifaga tayyor.',
    description:
      'Atlas — murakkab muhitlarda harakatlanish, buyumlarni ko‘tarish va inson bilan yonma-yon ishlash uchun yaratilgan yangi avlod gumanoid roboti.',
    specs: ['1,9 m bo‘y', '28 ta bo‘g‘im', 'AI navigatsiya'],
    accent: 'lime',
    number: '01',
  },
  {
    id: 'nora',
    name: 'Nora',
    category: 'Yordamchi',
    categoryKey: 'yordamchi',
    tagline: 'Uy uchun mehribon aql.',
    description:
      'Nora kundalik ishlarni osonlashtiradi: uyingizni taniydi, savollarga javob beradi va sizga kerakli paytda yoningizda bo‘ladi.',
    specs: ['Ovozli yordamchi', '12 soat quvvat', 'Xavfsiz sensorlar'],
    accent: 'peach',
    number: '02',
  },
  {
    id: 'bolt',
    name: 'Bolt',
    category: 'Sanoat',
    categoryKey: 'sanoat',
    tagline: 'Aniqlik bilan ishlaydi.',
    description:
      'Bolt ishlab chiqarish jarayonlarini tez, takrorlanuvchan va ishonchli bajarish uchun moslashuvchan robot-qo‘ldir.',
    specs: ['±0,02 mm aniqlik', 'Yuk: 18 kg', '24/7 ishlash'],
    accent: 'blue',
    number: '03',
  },
  {
    id: 'pixel',
    name: 'Pixel',
    category: 'Ta’lim',
    categoryKey: 'talim',
    tagline: 'Kashfiyotlar uchun yaratilgan.',
    description:
      'Pixel dasturlash va robototexnikani o‘rganishni qiziqarli sarguzashtga aylantiradi. Birinchi loyihangizni bugun boshlang.',
    specs: ['8+ yosh uchun', 'Blokli dasturlash', 'Modulli to‘plam'],
    accent: 'violet',
    number: '04',
  },
]

export const categories = [
  { label: 'Barchasi', value: 'all' },
  { label: 'Gumanoid', value: 'gumanoid' },
  { label: 'Yordamchi', value: 'yordamchi' },
  { label: 'Sanoat', value: 'sanoat' },
  { label: 'Ta’lim', value: 'talim' },
]

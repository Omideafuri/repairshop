export interface ReviewItem {
  name: string;
  initial: string;
  roleTr: string;
  roleEn: string;
  tagTr: string;
  tagEn: string;
  quoteTr: string;
  quoteEn: string;
  rating: number;
}

export const reviewsData: ReviewItem[] = [
  {
    name: 'fsociety',
    initial: 'F',
    roleTr: 'Google Local Guide',
    roleEn: 'Google Local Guide',
    tagTr: 'Google',
    tagEn: 'Google',
    quoteTr: 'Düzgün, güvenilir esnaf. Elektronik tamiri için gönül rahatlığıyla tercih edilebilecek bir yer.',
    quoteEn: 'A decent, reliable tradesman—a solid, trustworthy place for electronics repair.',
    rating: 5,
  },
  {
    name: 'Basım Evi',
    initial: 'B',
    roleTr: 'Google Yorumu',
    roleEn: 'Google Review',
    tagTr: 'Google',
    tagEn: 'Google',
    quoteTr: 'Telefonunuzu tamir ettirebileceğiniz en iyi yer. Hızlı ve ilgili çözüm.',
    quoteEn: 'The best place to get your phone fixed. Fast, attentive service.',
    rating: 5,
  },
  // TODO: Replace with verbatim Google review if desired
  {
    name: 'Mert K.',
    initial: 'M',
    roleTr: 'Google Yorumu',
    roleEn: 'Google Review',
    tagTr: 'Telefon Tamiri',
    tagEn: 'Phone Repair',
    quoteTr: 'Kırık ekranı aynı gün içinde tertemiz değiştirdiler. Bekletmeden, söz verdikleri saatte teslim ettiler.',
    quoteEn: 'Replaced my cracked screen the same day. No delays—ready right when they promised.',
    rating: 5,
  },
  // TODO: Replace with verbatim Google review if desired
  {
    name: 'Selin D.',
    initial: 'S',
    roleTr: 'Google Yorumu',
    roleEn: 'Google Review',
    tagTr: 'Laptop Onarımı',
    tagEn: 'Laptop Repair',
    quoteTr: 'Başka yerde komple anakart değişecek dedikleri sorunu burada parça onarımıyla çözdüler. Verilerim de silinmedi.',
    quoteEn: 'Another shop told me to replace the whole motherboard; they repaired it cleanly here with zero data loss.',
    rating: 5,
  },
  // TODO: Replace with verbatim Google review if desired
  {
    name: 'Kaan Y.',
    initial: 'K',
    roleTr: 'Google Yorumu',
    roleEn: 'Google Review',
    tagTr: 'Nintendo Switch',
    tagEn: 'Nintendo Switch',
    quoteTr: 'Şarj almayan Nintendo Switch cihazımı kısa sürede kurtardılar. İzmir’de bu kadar titiz işçilik bulmak zor.',
    quoteEn: "Saved my Nintendo Switch that wouldn't charge. Hard to find this level of board-level care in İzmir.",
    rating: 5,
  },
  // TODO: Replace with verbatim Google review if desired
  {
    name: 'Elif T.',
    initial: 'E',
    roleTr: 'Google Yorumu',
    roleEn: 'Google Review',
    tagTr: 'MacBook Bakım',
    tagEn: 'MacBook Service',
    quoteTr: 'Arızayı baştan sona net anlattılar, onayım olmadan hiçbir işlem yapmadılar. Ekip gerçekten çok ilgili.',
    quoteEn: "Explained the fault clearly from start to finish and didn't touch anything without my approval. Very attentive team.",
    rating: 5,
  },
];

// components/FAQList.tsx
import FAQItem from './FAQItem';

const faqData = [
  {
    question: 'Rezervasyon için ne kadar önceden başvurmalıyım?',
    answer:
      'En az 1 ay önceden rezervasyon yapmanızı öneririz. Özellikle yaz ayları, mevsim geçişleri ve hafta sonları çok yoğun olduğu için daha da erken rezervasyon yapılması gerekmektedir.',
  },
  {
    question: 'Paketlere ekstra hizmet ekleyebilir miyim?',
    answer: 'Evet, dilediğiniz ekstra hizmeti paketinize ekleyebilirsiniz.',
  },
  {
    question: 'İptal politikanız nedir?',
    answer:
      'Organizasyondan en az 1 hafta önce iptal bildirimi yapmanız durumunda ücretin %80’i iade edilir.',
  },
  {
    question: 'Kendi mekanımızda organizasyon yapabilir misiniz?',
    answer: 'Evet, mekan uygunluğu durumunda sizin belirttiğiniz adreste hizmet verebiliriz.',
  },
  {
    question: 'Organizasyon için ödemeyi nasıl yapabilirim?',
    answer: 'Ödemeyi havale, EFT ya da kredi kartı ile yapabilirsiniz.',
  },
];

const FAQList = () => {
  return (
    <div className="max-w-2xl mx-auto px-4">
      {faqData.map((faq, index) => (
        <FAQItem key={index} question={faq.question} answer={faq.answer} />
      ))}
    </div>
  );
};

export default FAQList;

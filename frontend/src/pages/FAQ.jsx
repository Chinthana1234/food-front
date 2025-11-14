const FAQ = () => {
  const faqs = [
    {
      question: 'How accurate is the nutritional information?',
      answer: 'Our nutritional database is regularly updated and verified by nutrition experts. We use standardized values for Sri Lankan foods based on local research and food composition tables.'
    },
    {
      question: 'Can I track multiple meals per day?',
      answer: 'Yes! You can log breakfast, lunch, dinner, and snacks throughout the day. The app will automatically calculate your daily totals.'
    },
    {
      question: 'How do I set my calorie goals?',
      answer: 'Go to Diet Goals in the Personalization section. You can set your daily calorie target based on your health goals, or let the app calculate it based on your profile information.'
    },
    {
      question: 'Is my data secure?',
      answer: 'Yes, we take data privacy seriously. All your personal information and meal logs are encrypted and stored securely. We never share your data with third parties.'
    },
    {
      question: 'Can I use this app offline?',
      answer: 'Basic features like meal logging work offline. However, some features like food search and syncing require an internet connection.'
    },
    {
      question: 'How do I add custom foods?',
      answer: 'You can add custom foods through the Add Meal page. Simply search for the food or add it manually with nutritional information.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-4 sm:p-6 md:p-8 lg:p-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">FAQ</h1>
        <p className="text-slate-400 mb-8">Frequently asked questions</p>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="rounded-2xl bg-slate-800/50 p-6 border border-emerald-500/20">
              <h3 className="text-lg font-semibold text-white mb-2">{faq.question}</h3>
              <p className="text-slate-300">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ;


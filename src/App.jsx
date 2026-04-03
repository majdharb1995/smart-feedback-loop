import FeedbackForm from './FeedbackForm'
// استيراد الصورة من المجلد الذي حددته في هيكلية ملفاتك
import background from './img/background.png' 

function App() {
  return (
    <div 
      className="min-h-screen w-full flex items-center justify-center p-4 bg-cover bg-center bg-no-repeat bg-fixed relative"
      style={{ backgroundImage: `url(${background})` }}
    >
      {/* طبقة تظليل خفيفة (Overlay) لضمان وضوح النموذج فوق أي خلفية */}
      <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px]"></div>

      {/* الحاوية الخاصة بالنموذج مع ضمان ظهورها فوق طبقة التظليل */}
      <div className="relative z-10 w-full flex items-center justify-center">
        <FeedbackForm />
      </div>
    </div>
  )
}

export default App
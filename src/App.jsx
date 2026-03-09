import React, { useEffect, useMemo, useState } from 'react';
import {
  Heart,
  RefreshCcw,
  CheckCircle2,
  XCircle,
  Utensils,
  CreditCard,
  DoorOpen,
  Share2,
  Award,
} from 'lucide-react';

const quizData = [
  { step: '입장', question: '두 명입니다.', options: ['Hai người.', 'Ba người.', 'Một người.', 'Bốn người.'], answer: 'Hai người.' },
  { step: '입장', question: '메뉴판 좀 주세요.', options: ['Cho tôi xem thực đơn.', 'Tính tiền.', 'Ngon quá.', 'Cảm ơn.'], answer: 'Cho tôi xem thực đơn.' },
  { step: '입장', question: '여기 앉아도 될까요?', options: ['Ngồi đây được không?', 'Đi đâu đấy?', 'Không sao.', 'Tạm biệt.'], answer: 'Ngồi đây được không?' },
  { step: '주문', question: '이거 하나 주세요.', options: ['Cho tôi một cái này.', 'Cho tôi hai cái này.', 'Cho tôi xem.', 'Tính tiền.'], answer: 'Cho tôi một cái này.' },
  { step: '주문', question: '물 주세요.', options: ['Cho tôi nước lọc.', 'Cho tôi bia.', 'Cho tôi trà.', 'Cho tôi sữa.'], answer: 'Cho tôi nước lọc.' },
  { step: '주문', question: '맥주 하나 주세요.', options: ['Cho tôi một bia.', 'Cho tôi một nước.', 'Cho tôi một cà phê.', 'Cho tôi một rượu.'], answer: 'Cho tôi một bia.' },
  { step: '주문', question: '고수 빼주세요.', options: ['Đừng cho rau mùi nhé.', 'Cho thêm rau mùi.', 'Rau mùi ngon.', 'Tôi thích rau mùi.'], answer: 'Đừng cho rau mùi nhé.' },
  { step: '주문', question: '고수 들어가요?', options: ['Món này có rau mùi không?', 'Món này cay không?', 'Món này ngon không?', 'Món này là gì?'], answer: 'Món này có rau mùi không?' },
  { step: '주문', question: '이거 맵나요?', options: ['Món này có cay không?', 'Món này có ngọt không?', 'Món này có mặn không?', 'Món này có chua không?'], answer: 'Món này có cay không?' },
  { step: '주문', question: '소금 빼주세요.', options: ['Đừng cho muối nhé.', 'Đừng cho đường nhé.', 'Đừng cho ớt nhé.', 'Đừng cho đá nhé.'], answer: 'Đừng cho muối nhé.' },
  { step: '주문', question: '추천해 주시겠어요?', options: ['Bạn có thể gợi ý cho tôi không?', 'Bạn làm gì?', 'Bạn đi đâu?', 'Bạn khỏe không?'], answer: 'Bạn có thể gợi ý cho tôi không?' },
  { step: '주문', question: '아주 맛있어요!', options: ['Ngon quá!', 'Cay quá!', 'Nóng quá!', 'Lạnh quá!'], answer: 'Ngon quá!' },
  { step: '계산', question: '계산해 주세요.', options: ['Tính tiền giúp tôi.', 'Cho tôi xem thực đơn.', 'Cho tôi nước.', 'Hẹn gặp lại.'], answer: 'Tính tiền giúp tôi.' },
  { step: '계산', question: '카드 결제 되나요?', options: ['Có thanh toán bằng thẻ không?', 'Có thanh toán bằng tiền mặt không?', 'Có ví không?', 'Có rẻ không?'], answer: 'Có thanh toán bằng thẻ không?' },
  { step: '계산', question: '영수증 주세요.', options: ['Cho tôi hóa đơn.', 'Cho tôi tiền.', 'Cho tôi món ăn.', 'Cho tôi ví.'], answer: 'Cho tôi hóa đơn.' },
];

const shuffleArray = (array) => [...array].sort(() => Math.random() - 0.5);

export default function App() {
  const [gameState, setGameState] = useState('START');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [lives, setLives] = useState(3);
  const [feedback, setFeedback] = useState(null);
  const [selectedOption, setSelectedOption] = useState(null);
  const [shuffledOptions, setShuffledOptions] = useState([]);

  useEffect(() => {
    if (gameState === 'QUIZ') {
      setShuffledOptions(shuffleArray(quizData[currentIdx].options));
      setSelectedOption(null);
    }
  }, [currentIdx, gameState]);

  const currentQuestion = useMemo(() => quizData[currentIdx], [currentIdx]);

  const startGame = () => {
    setGameState('QUIZ');
    setCurrentIdx(0);
    setLives(3);
    setFeedback(null);
    setSelectedOption(null);
  };

  const handleAnswer = (option) => {
    if (feedback) return;

    setSelectedOption(option);

    if (option === currentQuestion.answer) {
      setFeedback('correct');
      window.setTimeout(() => {
        if (currentIdx === quizData.length - 1) {
          setGameState('SUCCESS');
        } else {
          setCurrentIdx((prev) => prev + 1);
          setFeedback(null);
        }
      }, 800);
    } else {
      setFeedback('wrong');
      const newLives = lives - 1;
      setLives(newLives);
      window.setTimeout(() => {
        if (newLives <= 0) {
          setGameState('GAMEOVER');
        } else {
          setFeedback(null);
          setSelectedOption(null);
        }
      }, 800);
    }
  };

  const getStepIcon = (step) => {
    switch (step) {
      case '입장':
        return <DoorOpen className="h-5 w-5" />;
      case '주문':
        return <Utensils className="h-5 w-5" />;
      case '계산':
        return <CreditCard className="h-5 w-5" />;
      default:
        return null;
    }
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      window.alert('공유 링크가 복사되었습니다!');
    } catch (error) {
      window.prompt('아래 링크를 복사해서 공유하세요.', window.location.href);
    }
  };

  const getOptionClassName = (option) => {
    if (feedback === 'correct' && option === currentQuestion.answer) {
      return 'bg-green-500 border-green-600 text-white shadow-[0_4px_0_rgb(21,128,61)]';
    }

    if (feedback === 'wrong' && option === currentQuestion.answer) {
      return 'bg-green-100 border-green-500 text-green-700';
    }

    if (feedback === 'wrong' && option === selectedOption) {
      return 'bg-red-500 border-red-600 text-white opacity-60 translate-x-1';
    }

    return 'bg-white border-slate-200 text-slate-700 hover:border-red-300 hover:bg-red-50 shadow-[0_4px_0_rgb(226,232,240)] active:translate-y-1 active:shadow-none';
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center p-4 font-sans text-slate-800">
      <div className="relative flex aspect-[9/16] w-full max-w-md flex-col overflow-hidden rounded-[2.5rem] border-8 border-slate-200 bg-white shadow-2xl">
        <div className="h-6 w-full bg-slate-200 flex items-end justify-center pb-1">
          <div className="h-1 w-20 rounded-full bg-slate-400"></div>
        </div>

        <div className="relative bg-red-600 p-6 pt-8 text-center text-white">
          <h1 className="mb-1 text-xl font-black tracking-tight">XIN CHÀO VIETNAM</h1>
          <p className="text-xs font-medium uppercase tracking-widest text-red-100 opacity-80">Restaurant Conversation</p>

          {gameState === 'QUIZ' && (
            <div className="absolute right-6 top-8 flex gap-1 rounded-full bg-red-700/50 px-2 py-1">
              {[...Array(3)].map((_, i) => (
                <Heart
                  key={i}
                  className={`h-4 w-4 ${i < lives ? 'fill-yellow-400 text-yellow-400' : 'text-red-900 opacity-30'}`}
                />
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col overflow-y-auto p-6">
          {gameState === 'START' && (
            <div className="flex flex-1 flex-col items-center justify-center space-y-8 text-center">
              <div className="relative">
                <div className="flex h-32 w-32 items-center justify-center rounded-full bg-yellow-400 shadow-lg">
                  <Utensils className="h-16 w-16 text-red-600" />
                </div>
                <div className="absolute -bottom-2 -right-2 rounded-full bg-white p-2 shadow-md">
                  <span className="text-2xl">🇻🇳</span>
                </div>
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-black leading-tight text-slate-900">
                  베트남 식당 회화
                  <br />
                  정복하기
                </h2>
                <p className="text-sm font-medium text-slate-500">15개의 문장으로 여행 준비 끝!</p>
              </div>

              <div className="w-full space-y-3">
                <button
                  onClick={startGame}
                  className="w-full rounded-2xl bg-red-600 py-5 text-lg font-black text-white transition-all shadow-[0_8px_0_rgb(153,27,27)] hover:bg-red-700 active:translate-y-1 active:shadow-none"
                >
                  퀴즈 시작하기
                </button>
                <button
                  onClick={copyLink}
                  className="flex w-full items-center justify-center gap-2 py-3 text-xs font-bold uppercase tracking-widest text-slate-400"
                >
                  <Share2 className="h-4 w-4" /> Share with friends
                </button>
              </div>
            </div>
          )}

          {gameState === 'QUIZ' && (
            <div className="flex flex-1 flex-col space-y-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-[10px] font-bold uppercase tracking-tighter text-slate-600">
                    {getStepIcon(currentQuestion.step)}
                    <span>{currentQuestion.step} 단계</span>
                  </div>
                  <span className="text-xs font-black italic text-slate-300">
                    {currentIdx + 1} / {quizData.length}
                  </span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full border border-slate-200 bg-slate-100 p-0.5">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-yellow-400 to-yellow-500 transition-all duration-500"
                    style={{ width: `${((currentIdx + 1) / quizData.length) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div className="rounded-3xl border-2 border-dashed border-slate-200 bg-slate-50 p-6 text-center">
                <p className="mb-2 text-[10px] font-black uppercase tracking-widest text-slate-400">Translate to Vietnamese</p>
                <h3 className="break-keep text-xl font-black leading-snug text-slate-800">
                  &quot;{currentQuestion.question}&quot;
                </h3>
              </div>

              <div className="grid flex-1 gap-3">
                {shuffledOptions.map((option, index) => (
                  <button
                    key={`${option}-${index}`}
                    disabled={Boolean(feedback)}
                    onClick={() => handleAnswer(option)}
                    className={`relative overflow-hidden rounded-2xl border-2 p-4 text-left text-sm font-bold transition-all ${getOptionClassName(option)}`}
                  >
                    {option}
                  </button>
                ))}
              </div>

              <div className="flex h-10 items-center justify-center">
                {feedback === 'correct' && (
                  <div className="flex items-center gap-2 text-sm font-black text-green-600">
                    <CheckCircle2 className="h-5 w-5" /> Excellent!
                  </div>
                )}
                {feedback === 'wrong' && (
                  <div className="flex items-center gap-2 text-sm font-black text-red-600">
                    <XCircle className="h-5 w-5" /> Be Careful!
                  </div>
                )}
              </div>
            </div>
          )}

          {(gameState === 'SUCCESS' || gameState === 'GAMEOVER') && (
            <div className="flex flex-1 flex-col items-center justify-center space-y-6 text-center">
              <div
                className={`mb-2 flex h-24 w-24 items-center justify-center rounded-3xl shadow-xl ${
                  gameState === 'SUCCESS' ? 'bg-green-500' : 'bg-slate-800'
                }`}
              >
                {gameState === 'SUCCESS' ? <Award className="h-12 w-12 text-white" /> : <RefreshCcw className="h-12 w-12 text-white" />}
              </div>

              <div className="space-y-2">
                <h2 className={`text-2xl font-black ${gameState === 'SUCCESS' ? 'text-green-600' : 'text-slate-800'}`}>
                  {gameState === 'SUCCESS' ? 'Sẵn sàng rồi!' : 'Tiếc quá!'}
                </h2>
                <p className="px-4 text-sm font-medium leading-relaxed text-slate-500">
                  {gameState === 'SUCCESS'
                    ? '대단해요! 이제 베트남 어디를 가도 든든하겠네요. 여행을 떠날 준비가 되셨습니다!'
                    : '생명을 모두 소진했습니다. 조금만 더 연습해서 베트남 여행 마스터가 되어보세요!'}
                </p>
              </div>

              <div className="w-full space-y-3 pt-4">
                <button
                  onClick={startGame}
                  className={`w-full rounded-2xl py-4 font-black text-white transition-all shadow-lg ${
                    gameState === 'SUCCESS' ? 'bg-green-600 hover:bg-green-700' : 'bg-slate-900 hover:bg-black'
                  }`}
                >
                  {gameState === 'SUCCESS' ? '한 번 더 하기' : '다시 도전하기'}
                </button>
                <button
                  onClick={copyLink}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-slate-200 bg-white py-3 text-sm font-bold text-slate-600"
                >
                  <Share2 className="h-4 w-4" /> 친구에게 공유하기
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="flex h-8 w-full items-center justify-center">
          <div className="h-1.5 w-32 rounded-full bg-slate-300"></div>
        </div>
      </div>

      <div className="fixed left-10 top-10 -z-10 rotate-12 text-slate-200">
        <Utensils size={120} />
      </div>
      <div className="fixed bottom-10 right-10 -z-10 -rotate-12 text-slate-200">
        <CreditCard size={120} />
      </div>
    </div>
  );
}

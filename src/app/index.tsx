import { Link } from 'expo-router';
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const questions = [
  {
    question: 'ئەگەر ماسی لە ئاودا بمرێت، چی ڕوودەدات؟ 🐟',
    answers: ['دەفڕێت', 'دەبێتە ماسیی مردوو 😂', 'دەبێتە باڵندە'],
    correct: 1,
  },
  {
    question: 'کامەیان پێویستی بە خواردن نییە؟ 🤔',
    answers: ['مرۆڤ', 'مۆبایل', 'شیر'],
    correct: 1,
  },
  {
    question: 'ئەگەر کەسێک لە خەودا بخەوێت، چی دەکات؟ 😴',
    answers: ['دەخەوێت', 'دەڕوات', 'دەفڕێت'],
    correct: 0,
  },
  {
    question: 'کامەیان زیاتر دەترسێت؟ 😂',
    answers: ['پشیلە', 'ئەو کەسەی کارەبای لەسەرە', 'فیل'],
    correct: 1,
  },
  {
    question: 'ئەگەر مۆبایلەکەت قسە بکات، یەکەم چی دەڵێت؟ 📱',
    answers: ['تکایە شارژم بکە!', 'سڵاو ئەزیزم', 'من پاشا‌م'],
    correct: 0,
  },
  {
    question: 'کام ئاژەڵ ناتوانێت بپەڕێتەوە؟ 🐘',
    answers: ['پشیلە', 'فیل', 'باڵندە'],
    correct: 1,
  },
  {
    question: 'ئەگەر لە مانگدا بپەڕیت، چی دەبێت؟ 🌙',
    answers: ['زیاتر دەبەزیت', 'دەبیتە ماسی', 'دەچیتە ژێر زەوی'],
    correct: 0,
  },
  {
    question: 'کامەیان لە سەرما دا دەتوانێت بتپارێزێت؟ ❄️',
    answers: ['سەهۆڵ', 'پەتوو', 'کولێر'],
    correct: 1,
  },
  {
    question: 'ئەگەر کاتژمێر بوەستێت، چی دەبێت؟ ⏰',
    answers: ['کات وەستاوە', 'کاتژمێر دەخەوێت', 'ڕۆژ دەبێتە شەو'],
    correct: 0,
  },
  {
    question: 'کامەیان دەتوانێت لە ئاسماندا بفڕێت؟ ✈️',
    answers: ['پاسکیل', 'فڕۆکە', 'مێز'],
    correct: 1,
  },
  {
    question: 'ئەگەر پێڵاوەکانت لە پێت نەبن، لە کوێن؟ 👟',
    answers: ['لە دەستت', 'لە پێت نین!', 'لە ئاسمان'],
    correct: 1,
  },
  {
    question: 'کامەیان بۆ نووسین بەکاردێت؟ ✏️',
    answers: ['قەڵەم', 'قاپ', 'پەنجەرە'],
    correct: 0,
  },
  {
    question: 'ئەگەر سەگێک قسەی مرۆڤی بزانێت، چی دەکات؟ 🐶',
    answers: ['دەبێتە مامۆستا', 'دەفڕێت', 'دەبێتە ماسی'],
    correct: 0,
  },
  {
    question: 'کامەیان لە شەودا دەدرەوشێتەوە؟ 🌟',
    answers: ['خۆر', 'ئەستێرە', 'مێز'],
    correct: 1,
  },
  {
    question: 'ئەگەر چەتری لە ژێر باراندا نەبێت، چی ڕوودەدات؟ ☔',
    answers: ['تەڕ دەبیت', 'دەفڕیت', 'دەبیتە دار'],
    correct: 0,
  },
  {
    question: 'کامەیان ددانەکانی بەکاردەهێنێت بۆ خواردن؟ 🦁',
    answers: ['شێر', 'گوڵ', 'بەرد'],
    correct: 0,
  },
  {
    question: 'ئەگەر ئاو بخەیتە فریزەر، چی لێ دەبێت؟ 🧊',
    answers: ['دەبێتە ئاگر', 'دەبێتە سەهۆڵ', 'دەبێتە هەوا'],
    correct: 1,
  },
  {
    question: 'کامەیان بۆ پێوانەکردنی پلەی گەرمییە؟ 🌡️',
    answers: ['تێرمۆمێتەر', 'کاتژمێر', 'مۆبایل'],
    correct: 0,
  },
  {
    question: 'ئەگەر لە خۆت بپرسیت کێیت، کێ وەڵامت دەداتەوە؟ 😂',
    answers: ['خۆت', 'پشیلە', 'پۆلیس'],
    correct: 0,
  },
  {
    question: 'کامەیان پێویستی بە شارژکردن هەیە؟ 🔋',
    answers: ['بەرد', 'مۆبایل', 'دار'],
    correct: 1,
  },
];

export default function HomeScreen() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = questions[current];

  function chooseAnswer(index: number) {
    if (selected !== null) return;

    setSelected(index);

    if (index === question.correct) {
      setScore((previous) => previous + 1);
    }
  }

  function nextQuestion() {
    if (current === questions.length - 1) {
      setFinished(true);
    } else {
      setCurrent((previous) => previous + 1);
      setSelected(null);
    }
  }

  function restartGame() {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.logo}>iSIMPLE 🎮</Text>

        <Link href="/world" asChild>
          <Pressable style={styles.worldButton}>
            <Text style={styles.worldButtonText}>
              🌍 ENTER ERBIL WORLD
            </Text>
            <Text style={styles.worldSubText}>
              Explore Erbil in 3D
            </Text>
          </Pressable>
        </Link>

        {!finished ? (
          <>
            <Text style={styles.subtitle}>بەخێربێیت بۆ</Text>
            <Text style={styles.title}>Crazy Quiz 😂</Text>

            <View style={styles.scoreBox}>
              <Text style={styles.scoreText}>
                خاڵەکان: {score} ⭐
              </Text>
              <Text style={styles.progress}>
                پرسیاری {current + 1} لە {questions.length}
              </Text>
            </View>

            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${((current + 1) / questions.length) * 100}%` },
                ]}
              />
            </View>

            <View style={styles.questionBox}>
              <Text style={styles.question}>
                {question.question}
              </Text>
            </View>

            {question.answers.map((answer, index) => {
              let buttonStyle = styles.answer;

              if (selected !== null && index === question.correct) {
                buttonStyle = styles.correct;
              } else if (selected === index) {
                buttonStyle = styles.wrong;
              }

              return (
                <Pressable
                  key={index}
                  style={buttonStyle}
                  onPress={() => chooseAnswer(index)}
                >
                  <Text style={styles.answerText}>{answer}</Text>
                </Pressable>
              );
            })}

            {selected !== null && (
              <>
                <Text style={styles.feedback}>
                  {selected === question.correct
                    ? 'ئافەرین! وەڵامی دروستە! 🎉'
                    : 'ئای! هەڵەت کرد 😂'}
                </Text>

                <Pressable style={styles.nextButton} onPress={nextQuestion}>
                  <Text style={styles.nextText}>
                    {current === questions.length - 1
                      ? 'بینینی ئەنجام 🏆'
                      : 'پرسیاری داهاتوو ←'}
                  </Text>
                </Pressable>
              </>
            )}
          </>
        ) : (
          <View style={styles.resultBox}>
            <Text style={styles.resultEmoji}>🏆</Text>
            <Text style={styles.title}>تەواو بوو!</Text>
            <Text style={styles.resultText}>
              خاڵەکانت: {score} لە {questions.length}
            </Text>

            <Text style={styles.feedback}>
              {score === questions.length
                ? 'تۆ پاڵەوانی پرسیارە شێتانەکانیت! 🔥'
                : score >= 10
                ? 'زۆر باشە! تۆ زیرەکیت! 😎'
                : 'جارێکی تر تاقی بکەرەوە! 💪'}
            </Text>

            <Pressable style={styles.nextButton} onPress={restartGame}>
              <Text style={styles.nextText}>دووبارە یاری بکە 🔄</Text>
            </Pressable>
          </View>
        )}

        <Text style={styles.footer}>iSimple • Play & Laugh ❤️</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#100B20',
  },
  content: {
    flexGrow: 1,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    color: '#C9A7FF',
    fontSize: 25,
    fontWeight: '900',
    marginBottom: 25,
  },
  worldButton: {
    width: '100%',
    backgroundColor: '#176B48',
    borderWidth: 1,
    borderColor: '#42C98A',
    borderRadius: 18,
    padding: 18,
    marginBottom: 30,
    alignItems: 'center',
  },
  worldButtonText: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '900',
  },
  worldSubText: {
    color: '#C5F5DC',
    fontSize: 13,
    marginTop: 6,
  },
  subtitle: {
    color: '#B9A9D3',
    fontSize: 17,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '900',
    marginTop: 8,
    marginBottom: 25,
  },
  scoreBox: {
    width: '100%',
    backgroundColor: '#211638',
    borderRadius: 18,
    padding: 17,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  scoreText: {
    color: '#FFD36A',
    fontWeight: 'bold',
    fontSize: 15,
  },
  progress: {
    color: '#D5C9E8',
    fontSize: 14,
  },
  progressBar: {
    width: '100%',
    height: 7,
    backgroundColor: '#302342',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 20,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#9B65F5',
    borderRadius: 10,
  },
  questionBox: {
    width: '100%',
    backgroundColor: '#2A1C43',
    borderRadius: 22,
    padding: 25,
    marginBottom: 20,
    minHeight: 125,
    justifyContent: 'center',
  },
  question: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 36,
  },
  answer: {
    width: '100%',
    backgroundColor: '#211638',
    borderWidth: 1,
    borderColor: '#62458D',
    borderRadius: 16,
    padding: 18,
    marginBottom: 12,
  },
  correct: {
    width: '100%',
    backgroundColor: '#176B48',
    borderRadius: 16,
    padding: 18,
    marginBottom: 12,
  },
  wrong: {
    width: '100%',
    backgroundColor: '#A52C43',
    borderRadius: 16,
    padding: 18,
    marginBottom: 12,
  },
  answerText: {
    color: '#FFFFFF',
    fontSize: 17,
    textAlign: 'center',
    fontWeight: '600',
  },
  feedback: {
    color: '#FFD36A',
    fontSize: 19,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 18,
  },
  nextButton: {
    width: '100%',
    backgroundColor: '#9B65F5',
    padding: 18,
    borderRadius: 16,
    marginTop: 12,
  },
  nextText: {
    color: '#FFFFFF',
    fontSize: 18,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  resultBox: {
    width: '100%',
    alignItems: 'center',
  },
  resultEmoji: {
    fontSize: 75,
    marginBottom: 20,
  },
  resultText: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: 'bold',
    marginVertical: 20,
  },
  footer: {
    color: '#74658D',
    fontSize: 12,
    marginTop: 40,
  },
});
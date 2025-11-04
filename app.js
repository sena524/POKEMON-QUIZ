document.addEventListener('DOMContentLoaded', () => {
  // ポケモンクイズデータ (簡単・難しいモードそれぞれ10問)
  // ... (quizDataの定義は省略) ...
  const quizData = {
    easy: [
      { id: 495, question: "イッシュ地方で選べる草タイプの最初ポケモンは？", choices: ["ポカブ", "ツタージャ", "ミジュマル", "キバゴ"], correct: "ツタージャ", hintType: "none", textHint: "最終進化形はジャローダ。分類は「くさへびポケモン」だよ。" },
      { id: 498, question: "イッシュ地方で選べる炎タイプの最初ポケモンは？", choices: ["レシラム", "ポカブ", "エンブオー", "バオッキー"], correct: "ポカブ", hintType: "none", textHint: "最終進化形はエンブオー。かくとうタイプが追加される。" },
      { id: 501, question: "イッシュ地方で選べる水タイプの最初ポケモンは？", choices: ["ダイケンキ", "ミジュマル", "プルリル", "タマゲタケ"], correct: "ミジュマル", hintType: "none", textHint: "お腹のホタチで攻撃や防御をするよ。" },
      { id: 541, question: "糸で縫った葉っぱの服を着ているポケモン『クルミル』が進化した姿は？", choices: ["イシズマイ", "ハハコモリ", "クルマユ", "ミノマダム"], correct: "クルマユ", hintType: "none", textHint: "この姿から、さらにハハコモリへと進化する。" },
      { id: 509, question: "イッシュ地方の序盤で出会う悪タイプの猫のようなポケモンは？", choices: ["レパルダス", "チョロネコ", "ニャース", "エネコ"], correct: "チョロネコ", hintType: "none", textHint: "トレーナーの目を盗んで人のものを盗むことがあるよ。" },
      { id: 551, question: "砂漠に生息する、地面・悪タイプのワニのようなポケモンは？", choices: ["ワニノコ", "メグロコ", "サンド", "ワルビル"], correct: "メグロコ", hintType: "none", textHint: "サングラスをかけたような模様が特徴的。" },
      { id: 587, question: "空を飛ぶことができる、でんき・ひこうタイプのムササビポケモンは？", choices: ["ピカチュウ", "パチリス", "エモンガ", "デデンネ"], correct: "エモンガ", hintType: "none", textHint: "かわいい見た目だが、空から電撃を浴びせてくる。" },
      { id: 585, question: "季節によって姿が変わるポケモンは？", choices: ["ビビヨン", "シキジカ", "ポワルン", "ミノムッチ"], correct: "シキジカ", hintType: "none", textHint: "春、夏、秋、冬の4種類の姿を持つ。" },
      { id: 540, question: "糸で葉っぱを縫い合わせて服を作る、むし・くさタイプのポケモンは？", choices: ["クルミル", "ミノムッチ", "キャタピー", "フシデ"], correct: "クルミル", hintType: "none", textHint: "このポケモンは、進化した後も葉っぱの服を着ている。" },
      { id: 577, question: "特殊な液体に覆われた、緑色の小さなエスパータイプのポケモンは？", choices: ["ムンナ", "リグレー", "ユニラン", "ゴチム"], correct: "ユニラン", hintType: "none", textHint: "このポケモンは、タマゴから生まれた直後、すぐに殻を破って出てくる。" }
    ],
    hard: [
      { id: 583, question: "バニプッチからバニリッチに進化するのはレベルいくつでしょう？", choices: ["35", "37", "47", "50"], correct: "35", hintType: "none", textHint: "氷タイプ単独のポケモン。最終進化形はバイバニラ。" },
      { id: 633, question: "モノズがジヘッドに進化するのはレベルいくつでしょう？", choices: ["40", "50", "64", "60"], correct: "50", hintType: "none", textHint: "最終進化形はサザンドラ。進化に必要なレベルが非常に高いことでも知られている。" },
      { id: 523, question: "『ポケットモンスター ブラック・ホワイト』で技マシン60に入っている技は？", choices: ["ねっぷう", "まもる", "てだすけ", "さきおくり"], correct: "さきおくり", hintType: "none", textHint: "変化技。相手の行動を遅らせる効果がある。" },
      { id: 593, question: "オスとメスでデザインが異なる、ブルンゲルの全国図鑑番号は？", choices: ["591", "593", "601", "610"], correct: "593", hintType: "none", textHint: "タイプはみず・ゴースト。オスの体色は青、メスの体色はピンクだ。" },
      { id: 681, question: "全国図鑑番号681番のポケモンの進化に必要な進化の石は？", choices: ["やみのいし", "めざめいし", "つきのいし", "まんまるいし"], correct: "やみのいし", hintType: "none", textHint: "全国図鑑番号681番は、実はイッシュ地方ではなくカロス地方のポケモンだが、非常に難易度の高い問題として残している。" },
      { id: 579, question: "特性が「マジックガード」である、エスパータイプのポケモンは？", choices: ["ゴチルゼル", "ムシャーナ", "ランクルス", "シンボラー"], correct: "ランクルス", hintType: "none", textHint: "進化前のユニランは、クイズの簡単モードにも登場している。" },
      { id: 554, question: "ダルマッカの全国図鑑番号は？", choices: ["554", "555", "560", "570"], correct: "554", hintType: "none", textHint: "最終進化形のヒヒダルマは、特性「ダルマモード」を持つ。" },
      { id: 638, question: "『ポケットモンスター ブラック・ホワイト』で技マシン80に入っている技は？", choices: ["ストーンエッジ", "いわなだれ", "じしん", "がんせきふうじ"], correct: "いわなだれ", hintType: "none", textHint: "岩タイプの中堅技としてよく使われる技だ。" },
      { id: 567, question: "古代から復元されたポケモンで、特性によってHPが半分以下になると攻撃が下がるのは？", choices: ["プテラ", "アーケオス", "アバゴーラ", "イワパレス"], correct: "アーケオス", hintType: "none", textHint: "このポケモンの特性は「よわき」。" },
      { id: 588, question: "カブルモがアギルダーと通信交換することで進化する、むし・はがねタイプのポケモンは？", choices: ["シュバルゴ", "ペンドラー", "ハハコモリ", "アイアント"], correct: "シュバルゴ", hintType: "none", textHint: "鎧を身にまとった騎士のような姿をしている。" }
    ]
  };

  let currentQuizData = []; 
  let currentQuestionIndex = 0;
  let score = 0;
  let totalQuestions = 0;

  const difficultySelection = document.getElementById("difficulty-selection");
  const quizScreen = document.getElementById("quiz-screen");
  const easyBtn = document.getElementById("easy-btn");
  const hardBtn = document.getElementById("hard-btn");
  const resetButton = document.getElementById("reset-button"); 

  const headerElement = document.querySelector("#quiz-screen h1");
  const questionElement = document.getElementById("question");
  const choicesElement = document.getElementById("choices");
  const scoreDisplay = document.getElementById("score-display");
  const resultMessage = document.getElementById("result-message");

  // ヒント関連のDOM要素
  const hintArea = document.getElementById("hint-area");
  const textHintDisplay = document.getElementById("text-hint-display"); 
  const showTextHintBtn = document.getElementById("show-text-hint-btn"); 

  // --- 配列をシャッフルする関数 (Fisher-Yatesアルゴリズム) ---
  function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]]; 
    }
    return array;
  }

  // --- リセット機能の追加 ---
  resetButton.addEventListener("click", resetToStart); 

  function resetToStart() {
      // ユーザーが意図的に戻ることを確認
      if (!confirm("クイズを中断して最初に戻りますか？")) {
          return; 
      }
      
      // ゲームの状態を初期化
      currentQuestionIndex = 0;
      score = 0;
      currentQuizData = [];
      totalQuestions = 0;

      // 画面を切り替える
      quizScreen.style.display = "none";
      difficultySelection.style.display = "block";
  }
  // -------------------------

  // --- 難易度選択の処理 ---
  easyBtn.addEventListener("click", () => startQuiz("easy"));
  hardBtn.addEventListener("click", () => startQuiz("hard"));

  function startQuiz(difficulty) {
    currentQuizData = shuffleArray([...quizData[difficulty]]);
    currentQuestionIndex = 0; 
    score = 0; 

    totalQuestions = currentQuizData.length;
    difficultySelection.style.display = "none";
    quizScreen.style.display = "block";
    updateScoreDisplay();
    showQuestion();
  }

  // --- スコア表示の更新 ---
  function updateScoreDisplay() {
      scoreDisplay.textContent = `正解数: ${score} / ${totalQuestions}`;
  }

  // --- 現在の質問を表示 ---
  function showQuestion() {
    const currentQuestion = currentQuizData[currentQuestionIndex];

    headerElement.textContent = `Q${currentQuestionIndex + 1}`;
    questionElement.textContent = currentQuestion.question;
    resultMessage.textContent = ""; 
    
    // ヒントの表示（テキストヒントのみ）
    hintArea.style.display = "block";
    textHintDisplay.style.display = "none";
    showTextHintBtn.disabled = false;
    showTextHintBtn.textContent = "ヒントを見る";

    textHintDisplay.textContent = currentQuestion.textHint || "ヒントはありません。";
    
    showTextHintBtn.onclick = () => {
        textHintDisplay.style.display = "block";
        showTextHintBtn.disabled = true;
        showTextHintBtn.textContent = "ヒント (使用済)";
    };
    
    // 選択肢をリセット
    choicesElement.innerHTML = '';

    currentQuestion.choices.forEach(choice => {
      const button = document.createElement("button");
      button.textContent = choice;
      button.className = ''; 
      button.addEventListener("click", () => selectAnswer(button, choice));
      choicesElement.appendChild(button);
    });

    enableChoices(true);
  }

  // --- 答えを選択 (ボタン要素と選択肢を引数に追加) ---
  function selectAnswer(clickedButton, choice) {
    const currentQuestion = currentQuizData[currentQuestionIndex];
    enableChoices(false); // 全ての選択肢を無効化

    const allButtons = choicesElement.querySelectorAll('button');

    // 判定とスコア更新
    if (choice === currentQuestion.correct) {
      score++;
      resultMessage.textContent = "正解！";
      resultMessage.style.color = "#4CAF50"; 
      clickedButton.classList.add('correct-choice'); 
    } else {
      resultMessage.textContent = "不正解。正解は " + currentQuestion.correct + " です。";
      resultMessage.style.color = "#f44336"; 
      clickedButton.classList.add('incorrect-choice'); 

      allButtons.forEach(button => {
        if (button.textContent === currentQuestion.correct) {
          button.classList.add('correct-choice');
        }
      });
    }

    updateScoreDisplay();
    
    // 2.5秒後に次の質問へ自動遷移
    setTimeout(nextQuestion, 2500); 
  }

  // --- 選択肢ボタンの有効/無効を切り替える ---
  function enableChoices(enabled) {
    choicesElement.querySelectorAll('button').forEach(button => {
        button.disabled = !enabled;
    });
    // テキストヒントボタンの制御
    showTextHintBtn.disabled = !enabled || showTextHintBtn.disabled;
  }

  // --- 次の質問に進む ---
  function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < currentQuizData.length) {
      showQuestion();
    } else {
      showResults();
    }
  }

  // --- クイズの結果を表示 ---
  function showResults() {
    questionElement.textContent = `クイズ終了！あなたのスコアは ${score} / ${totalQuestions} です。`;
    choicesElement.innerHTML = '';
    headerElement.textContent = "結果発表！";
    resultMessage.textContent = "";
    document.getElementById("hint-area").style.display = "none";
    scoreDisplay.textContent = "";

    const retryButton = document.createElement("button");
    retryButton.textContent = "もう一度プレイする";
    retryButton.style.marginTop = "20px";
    // window.location.reload() の代わりに、resetToStart を呼び出すことで「難易度選択」に戻る
    retryButton.addEventListener("click", resetToStart); 
    choicesElement.appendChild(retryButton);
  }
});
document.addEventListener('DOMContentLoaded', () => {
  // ★問題のレパートリーを各難易度20問に増やしました★
  const quizData = {
    easy: [
      { id: 495, question: "イッシュ地方で選べる草タイプの最初ポケモンは？", choices: ["ポカブ", "ツタージャ", "ミジュマル", "キバゴ"], correct: "ツタージャ", textHint: "最終進化形はジャローダ。分類は「くさへびポケモン」だよ。" },
      { id: 498, question: "イッシュ地方で選べる炎タイプの最初ポケモンは？", choices: ["レシラム", "ポカブ", "エンブオー", "バオッキー"], correct: "ポカブ", textHint: "最終進化形はエンブオー。かくとうタイプが追加される。" },
      { id: 501, question: "イッシュ地方で選べる水タイプの最初ポケモンは？", choices: ["ダイケンキ", "ミジュマル", "プルリル", "タマゲタケ"], correct: "ミジュマル", textHint: "お腹のホタチで攻撃や防御をするよ。" },
      { id: 541, question: "糸で縫った葉っぱの服を着ているポケモン『クルミル』が進化した姿は？", choices: ["イシズマイ", "ハハコモリ", "クルマユ", "ミノマダム"], correct: "クルマユ", textHint: "この姿から、さらにハハコモリへと進化する。" },
      { id: 509, question: "イッシュ地方の序盤で出会う悪タイプの猫のようなポケモンは？", choices: ["レパルダス", "チョロネコ", "ニャース", "エネコ"], correct: "チョロネコ", textHint: "トレーナーの目を盗んで人のものを盗むことがあるよ。" },
      { id: 551, question: "砂漠に生息する、地面・悪タイプのワニのようなポケモンは？", choices: ["ワニノコ", "メグロコ", "サンド", "ワルビル"], correct: "メグロコ", textHint: "サングラスをかけたような模様が特徴的。" },
      { id: 587, question: "空を飛ぶことができる、でんき・ひこうタイプのムササビポケモンは？", choices: ["ピカチュウ", "パチリス", "エモンガ", "デデンネ"], correct: "エモンガ", textHint: "かわいい見た目だが、空から電撃を浴びせてくる。" },
      { id: 585, question: "季節によって姿が変わるポケモンは？", choices: ["ビビヨン", "シキジカ", "ポワルン", "ミノムッチ"], correct: "シキジカ", textHint: "春、夏、秋、冬の4種類の姿を持つ。" },
      { id: 540, question: "糸で葉っぱを縫い合わせて服を作る、むし・くさタイプのポケモンは？", choices: ["クルミル", "ミノムッチ", "キャタピー", "フシデ"], correct: "クルミル", textHint: "このポケモンは、進化した後も葉っぱの服を着ている。" },
      { id: 577, question: "特殊な液体に覆われた、緑色の小さなエスパータイプのポケモンは？", choices: ["ムンナ", "リグレー", "ユニラン", "ゴチム"], correct: "ユニラン", textHint: "このポケモンは、タマゴから生まれた直後、すぐに殻を破って出てくる。" },
      { id: 519, question: "イッシュ地方のノーマル・ひこうタイプの鳥ポケモンは？", choices: ["オオタチ", "ムクホーク", "マメパト", "スワンナ"], correct: "マメパト", textHint: "最終進化形はケンホロウ。オスとメスで姿が違う。" },
      { id: 531, question: "HPが高いことで知られる、ノーマルタイプの看護師のようなポケモンは？", choices: ["ラッキー", "ハピナス", "タブンネ", "プクリン"], correct: "タブンネ", textHint: "アローラ地方ではメガシンカが可能です。" },
      { id: 543, question: "胴体が長いムカデのような姿をした、むし・どくタイプのポケモンは？", choices: ["フシデ", "ホイーガ", "ペンドラー", "アリアドス"], correct: "フシデ", textHint: "最終進化形のペンドラーはすばやさも高い。" },
      { id: 522, question: "シマウマのような模様を持つ、でんきタイプのポケモンは？", choices: ["ゼブライカ", "シママ", "ライボルト", "レントラー"], correct: "シママ", textHint: "最終進化形のゼブライカは攻撃的な見た目になる。" },
      { id: 556, question: "砂漠で出会う、サボテンのような姿のくさタイプのポケモンは？", choices: ["ノクタス", "マラカッチ", "サボネア", "ナッシー"], correct: "マラカッチ", textHint: "分類は「サボテンポケモン」。" },
      { id: 561, question: "古代の文明の壁画をモチーフにした、ひこう・エスパータイプのポケモンは？", choices: ["ムシャーナ", "ウォーグル", "シンボラー", "リグレー"], correct: "シンボラー", textHint: "空を飛ぶ鳥のような姿をしている。" },
      { id: 590, question: "森の中に生息する、くさ・ゴーストタイプのキノコポケモンは？", choices: ["モロバレル", "ブルンゲル", "バケッチャ", "プルリル"], correct: "プルリル", textHint: "オスとメスで体色が異なるのが特徴。" },
      { id: 532, question: "工事現場で働いている、かくとうタイプの子供のポケモンは？", choices: ["ドッコラー", "ローブシン", "ワンリキー", "テッシード"], correct: "ドッコラー", textHint: "木材を持っていて、最終進化するとコンクリートの柱を持つ。" },
      { id: 624, question: "小さい体に大きな剣を持っており、常に誰かにバトルを挑みたがっているポケモンは？", choices: ["コマタナ", "キリキザン", "ヒトツキ", "ギルガルド"], correct: "コマタナ", textHint: "タイプはあく・はがね。最終進化形はキリキザン。" },
      { id: 627, question: "イッシュ地方の準伝説的なポケモンで、かくとう・ひこうタイプのポケモンは？", choices: ["コバルオン", "ビリジオン", "トルネロス", "ウォーグル"], correct: "ウォーグル", textHint: "実は準伝説ではなく、ワシをモチーフにした一般ポケモン。" }
    ],
    hard: [
      { id: 583, question: "バニプッチからバニリッチに進化するのはレベルいくつでしょう？", choices: ["35", "37", "47", "50"], correct: "35", textHint: "氷タイプ単独のポケモン。最終進化形はバイバニラ。" },
      { id: 633, question: "モノズがジヘッドに進化するのはレベルいくつでしょう？", choices: ["40", "50", "64", "60"], correct: "50", textHint: "最終進化形はサザンドラ。進化に必要なレベルが非常に高いことでも知られている。" },
      { id: 523, question: "『ポケットモンスター ブラック・ホワイト』で技マシン60に入っている技は？", choices: ["ねっぷう", "まもる", "てだすけ", "さきおくり"], correct: "さきおくり", textHint: "変化技。相手の行動を遅らせる効果がある。" },
      { id: 593, question: "オスとメスでデザインが異なる、ブルンゲルの全国図鑑番号は？", choices: ["591", "593", "601", "610"], correct: "593", textHint: "タイプはみず・ゴースト。オスの体色は青、メスの体色はピンクだ。" },
      { id: 681, question: "全国図鑑番号681番のポケモンの進化に必要な進化の石は？", choices: ["やみのいし", "めざめいし", "つきのいし", "まんまるいし"], correct: "やみのいし", textHint: "全国図鑑番号681番は、実はイッシュ地方ではなくカロス地方のポケモンだが、非常に難易度の高い問題として残している。" },
      { id: 579, question: "特性が「マジックガード」である、エスパータイプのポケモンは？", choices: ["ゴチルゼル", "ムシャーナ", "ランクルス", "シンボラー"], correct: "ランクルス", textHint: "進化前のユニランは、クイズの簡単モードにも登場している。" },
      { id: 554, question: "ダルマッカの全国図鑑番号は？", choices: ["554", "555", "560", "570"], correct: "554", textHint: "最終進化形のヒヒダルマは、特性「ダルマモード」を持つ。" },
      { id: 638, question: "『ポケットモンスター ブラック・ホワイト』で技マシン80に入っている技は？", choices: ["ストーンエッジ", "いわなだれ", "じしん", "がんせきふうじ"], correct: "いわなだれ", textHint: "岩タイプの中堅技としてよく使われる技だ。" },
      { id: 567, question: "古代から復元されたポケモンで、特性によってHPが半分以下になると攻撃が下がるのは？", choices: ["プテラ", "アーケオス", "アバゴーラ", "イワパレス"], correct: "アーケオス", textHint: "このポケモンの特性は「よわき」。" },
      { id: 588, question: "カブルモがアギルダーと通信交換することで進化する、むし・はがねタイプのポケモンは？", choices: ["シュバルゴ", "ペンドラー", "ハハコモリ", "アイアント"], correct: "シュバルゴ", textHint: "鎧を身にまとった騎士のような姿をしている。" },
      { id: 618, question: "『ポケットモンスター ブラック・ホワイト』で、バトルサブウェイのフロンティアブレーンであるノボリとクダリが繰り出すポケモンは？", choices: ["ブルンゲル・シビルドン", "ギギギアル・アーケオス", "ナットレイ・オノノクス", "ワルビアル・デンチュラ"], correct: "ブルンゲル・シビルドン", textHint: "ダブルバトルで登場する。ノボリはブルンゲルを、クダリはシビルドンを出すことが多い。" },
      { id: 641, question: "トルネロスがボルトロスと入れ替わるソフトは？", choices: ["ブラック", "ホワイト", "ブラック２", "ホワイト２"], correct: "ブラック", textHint: "トルネロスはブラック限定で、ボルトロスはホワイト限定で出現する。" },
      { id: 597, question: "くさ・はがねタイプで、フィールドに出るとまきびしを自動で撒くポケモンは？", choices: ["ナットレイ", "テッシード", "ギギギアル", "フォレトス"], correct: "ナットレイ", textHint: "特性「てつのトゲ」を持つ。高い防御力で知られている。" },
      { id: 550, question: "フォルムが2種類ある、みず・ノーマルタイプの魚ポケモンは？", choices: ["バスラオ", "カマスジョー", "サメハダー", "ハンテール"], correct: "バスラオ", textHint: "赤筋と青筋の2つのフォルムが存在する。" },
      { id: 649, question: "ゲノセクトの専用技「テクノバスター」のタイプを変更できるアイテムは？", choices: ["いしプレート", "カセキ", "カセット", "シルクのスカーフ"], correct: "カセット", textHint: "4種類のカセットが存在し、それぞれ炎・水・氷・雷のタイプに変更できる。" },
      { id: 589, question: "アギルダーの全国図鑑番号は？", choices: ["589", "591", "617", "630"], correct: "617", textHint: "カブルモと通信交換することで進化する。ちなみに全国図鑑番号589番はシュバルゴ。" },
      { id: 621, question: "『ポケットモンスター ブラック・ホワイト』で、フキヨセシティのジムリーダーを務めるのは？", choices: ["フウロ", "アーティ", "カミツレ", "ヤーコン"], correct: "フウロ", textHint: "ひこうタイプの使い手。後に彼女の父がジムリーダーになった場所もある。" },
      { id: 559, question: "あく・かくとうタイプで、頭にフードのような皮を被ったワニポケモンは？", choices: ["ワルビル", "ズルッグ", "ワルビアル", "メグロコ"], correct: "ズルッグ", textHint: "最終進化形はズルズキン。頭の皮はゴムのように伸び縮みする。" },
      { id: 604, question: "でんきタイプの無性別ポケモンで、特性「ふゆう」を持つのは？", choices: ["シビルドン", "シビビール", "ゼブライカ", "デンチュラ"], correct: "シビルドン", textHint: "弱点がじめんタイプのみになることを防いでいる。" },
      { id: 609, question: "ゴーストタイプのポケモンで、炎を吐き出すランプの姿をしているのは？", choices: ["ランプラー", "シャンデラ", "ヒトモシ", "ゲンガー"], correct: "シャンデラ", textHint: "分類は「ゆうれいポケモン」。進化前はヒトモシ。" }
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
    const shuffled = [...array]; 
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]; 
    }
    return shuffled;
  }

  // --- リセット機能 ---
  resetButton.addEventListener("click", resetToStart); 

  function resetToStart() {
      if (!confirm("クイズを中断して最初に戻りますか？")) {
          return; 
      }
      
      currentQuestionIndex = 0;
      score = 0;
      currentQuizData = [];
      totalQuestions = 0;

      quizScreen.style.display = "none";
      difficultySelection.style.display = "block";
  }
  // -------------------------

  // --- 難易度選択の処理 ---
  easyBtn.addEventListener("click", () => startQuiz("easy"));
  hardBtn.addEventListener("click", () => startQuiz("hard"));

  function startQuiz(difficulty) {
    // ★修正: 全問題からシャッフルし、最初の10問を抽出★
    const fullQuestionSet = quizData[difficulty];
    currentQuizData = shuffleArray(fullQuestionSet).slice(0, 10);
    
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
    
    // ヒントの表示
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

    // 選択肢もランダムに並び替える
    const shuffledChoices = shuffleArray(currentQuestion.choices);
    
    shuffledChoices.forEach(choice => {
      const button = document.createElement("button");
      button.textContent = choice;
      button.className = ''; 
      button.addEventListener("click", () => selectAnswer(button, choice));
      choicesElement.appendChild(button);
    });

    enableChoices(true);
  }

  // --- 答えを選択 ---
  function selectAnswer(clickedButton, choice) {
    const currentQuestion = currentQuizData[currentQuestionIndex];
    enableChoices(false); 

    const allButtons = choicesElement.querySelectorAll('button');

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
    retryButton.textContent = "難易度選択に戻る"; // テキストを修正
    retryButton.style.marginTop = "20px";
    retryButton.addEventListener("click", resetToStart); 
    choicesElement.appendChild(retryButton);
  }
});
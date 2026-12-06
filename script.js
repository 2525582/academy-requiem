"use strict";
/* ACADEMY REQUIEM - original visual novel. Audio is fully synthesized with WebAudio. */
/*STORY-DATA-START*/
var CLUES = {
  "rose":{"name":"黒く染められた薔薇","desc":"現場に残される花。棘薔薇への挑発に見えるが、本当にそうだろうか。"},
  "page":{"name":"破られた出席簿のページ","desc":"現場ごとに破り取られるページ。破られる枚数には規則性がある。"},
  "ribbon":{"name":"ほどけたリボン","desc":"第一章、棘薔薇の黒いリボンがほどけた。結び直した相手が、彼のアリバイの鍵になる。"},
  "ghost":{"name":"詩織の「幽霊はいない」","desc":"詩織は言い切った。この学園に幽霊はいない、と。なぜそこまで断言できるのか。"},
  "roster":{"name":"十年前の出席簿の順番","desc":"被害者は今の成績順ではなく、十年前の名簿の順番で選ばれている。"},
  "photo":{"name":"十年前の写真","desc":"資料室の写真。笑顔の生徒が、黒い薔薇を抱えている。"},
  "blank":{"name":"時間割メモの空白","desc":"完璧な詩織の時間割メモに、毎日ひとつだけ空白がある。その時間、犯人は詩織を試していた。"},
  "ink":{"name":"黒い染料","desc":"薔薇を染めたのと同じ染料。学園内で保管されている場所は限られる。"},
  "keylog":{"name":"合鍵の貸出記録","desc":"夜間に資料室の合鍵を借りた記録。借り主の欄には、用務員の名前があった。"},
  "dyehand":{"name":"染料の付いた手","desc":"用務員・藤宮の指先に残る、黒い染料の痕。洗っても落ちない種類の染料だ。"},
  "testnote":{"name":"試すようなメモ","desc":"詩織の机に入っていた、差出人不明の短いメモ。空白の時間にだけ届いていた。"},
  "ribbonwho":{"name":"リボンを結んだ相手","desc":"事件の起きた時間、棘薔薇のリボンを結び直したのは詩織だった。二人はずっと一緒にいた。"},
  "memo10":{"name":"十年前の職員メモ","desc":"『澪の件、生徒に聞き取りをするな』。学園が意図的に真相を遠ざけていた証拠。"},
  "stair":{"name":"旧校舎の階段の傷","desc":"十年前の転落現場とされる階段。手すりの傷は、誰かともみ合った痕跡に見える。"}
};
var CHAPTERS = [{"id":0,"title":"序章 ― 転入初日","start":"pro1"},{"id":1,"title":"第一章 ― 黒薔薇","start":"c1_1"},{"id":2,"title":"第二章 ― 名簿の順番","start":"c2_1"},{"id":3,"title":"第三章 ― 十年前の写真","start":"c3_1"},{"id":4,"title":"第四章 ― 最後の標的","start":"c4_1"},{"id":5,"title":"終章 ― 推理","start":"fin1"}];
var ENDINGS = {
  "truth":{"title":"ENDING — TRUTH","name":"真相エンド","text":"犯人は捕まり、十年前の死は、ようやく事故ではなく事件として記録された。\n詩織は震える手で、真実を公表する文書に署名した。棘薔薇は言った。\n「Oh Beautiful!!!! ……あの子の名前も、やっと呼ばれたね」\n黒薔薇の花は、もう学園に届くことはない。"},
  "wrong":{"title":"ENDING — WRONG ACCUSATION","name":"誤認エンド","text":"推理は外れた。証拠は足りず、犯人は闇の中へ消えた。\n疑われた者は傷つき、本当の犯人は次のページを破る準備を続けている。\n出席簿は、まだ閉じられていない。"},
  "cover":{"title":"ENDING — COVER-UP","name":"隠蔽エンド","text":"犯人は静かに学園を去り、事件は「模倣犯の自殺未遂」として処理された。\n十年前の死は、再び事故のままになった。\n詩織は誰もいない教室で、空白だらけの時間割メモを破り捨てた。\n「……わたくしは、間違えたのかしら」"},
  "bad":{"title":"ENDING — BAD","name":"バッドエンド","text":"その夜、屋上に残されていたのは、ほどけた黒いリボンと、黒く染められた薔薇だった。\n華園棘薔薇の名前が、出席簿から破り取られた。\n守れたはずの未来は、二度と戻らない。"}
};
var STORY = {
"pro1":{ch:0,bg:"classroom",bgm:"daily",card:"序章 ― 転入初日",lines:[
  ["n","四月。私立星蘭学園。名門と呼ばれるこの学校に、今日、あなたは転入した。"],
  ["n","前の学校と何もかもが違う。制服の生地、廊下の静けさ、生徒たちの背筋の伸び方まで。"],
  ["p","（緊張するな……。初日くらい、無事に終わってくれ）"],
  ["t","では、転入生を紹介します。皆さん、仲良くしてくださいね"],
  ["p","は、はい。今日からお世話になります。よろしくお願いします"],
  ["s","あら。転入の時期としては、ずいぶん中途半端ですわね"],
  ["n","最前列の窓際。艶やかな髪の少女が、こちらを値踏みするように見ていた。"],
  ["s","わたくしは西園寺詩織。このクラスの学級委員です。遅刻、忘れ物、規則違反。そのどれも、わたくしは見逃しませんわ"],
  ["p","（いきなり厳しい……）"],
  ["i","Oh……"],
  ["n","その時、後ろの席で金色の長い髪の生徒が、鏡を覗き込んでため息をついた。"],
  ["i","今朝もボクは美しい。Oh Beautiful!!!! 転入生、キミは運がいいね。ボクの隣の席だなんて",null,"i:kime"],
  ["s","華園棘薔薇。授業中ですわよ",null,"s:angry"],
  ["i","知ってるよ、詩織。でも美しさは止められないのさ。ボクは華園棘薔薇。キミ、面白そうな顔をしてるね",null,"i:normal"],
  ["p","（この二人……絶対、普通じゃない）"],
  ["s","言っておきますけれど、華園さんに構っている暇はありませんわ。来週の実力試験、わたくしは当然、一位ですから"],
  ["i","あらら、また始まった。その『当然』が崩れる顔、ボクは早く見たいなあ"],
  ["s","崩れませんわ。努力は裏切りませんもの",null,"s:angry"],
  ["n","火花の散るようなやり取り。けれど不思議と、険悪ではなかった。互いの実力を、誰より認め合っている者同士の空気だった。"],
  ["t","席に着いてください。今日は初日ですから、放課後に校内を案内してもらいましょう"],
  ["s","……仕方ありませんわね。案内は、わたくしがします",null,"s:normal"],
  ["i","じゃあボクも行く。退屈はボクの天敵だからね"]
],next:"pro2"},
"pro2":{ch:0,bg:"corridor",bgm:"daily",lines:[
  ["n","放課後。案内の途中、旧校舎へ続く廊下の前で、詩織の足が止まった。"],
  ["p","西園寺さん？　あっちは行かないの？"],
  ["s","旧校舎は立入禁止です。十年前に……いえ、何でもありませんわ"],
  ["i","ふうん。今の『間』、なあに？"],
  ["s","何でもないと言ったでしょう。この学園に、幽霊なんていませんわ"],
  ["n","――その言葉が、最初の伏線だったと気づくのは、ずっと後のことになる。","clue:ghost"],
  ["p","（幽霊の話なんて、誰もしてないのに……）"],
  ["n","その瞬間だった。",null,"s:surprise,i:surprise"],
  ["u","きゃあああっ！"],
  ["n","悲鳴。音楽室の方からだった。三人は顔を見合わせ、走った。","fx:sting"],
  ["n","音楽室の扉の前。人だかりの向こうに、生徒が一人、倒れていた。","fx:shake"],
  ["p","（嘘だろ……転入初日だぞ、今日は）"],
  ["s","……全員、下がって。現場に触れてはいけませんわ",null,"s:normal"],
  ["i","詩織、見て。あの子の手元……",null,"i:serious"],
  ["n","倒れた生徒の手の傍らに、一輪の薔薇が置かれていた。黒く、染められた薔薇が。","clue:rose"],
  ["n","そして床には、破られた出席簿のページが、紙吹雪のように散らばっていた。","clue:page"],
  ["t","け、警察を……！　生徒は教室に戻ってください！"],
  ["u","ねえ、あの転入生……今日来たばかりだよね"],
  ["u","事件の日に転入なんて、怪しくない……？"],
  ["p","（疑われてる。初日から、私が疑われてる）"],
  ["s","……転入生。あなた、放課後はわたくしたちと一緒にいましたわね",null,"s:normal,i:normal"],
  ["p","うん。ずっと一緒だった"],
  ["i","ボクが保証するよ。キミはボクの美しさを眺めていたからね。……でも、それを証明できるのはボクたちだけだ"],
  ["s","なら、証明できる形にしましょう。犯人を見つければ、あなたの疑いも晴れますわ"],
  ["p","見つけるって……私たちが？"],
  ["s","当然ですわ。この学園で起きたことを、この学園の生徒が見過ごす理由がありませんもの"],
  ["i","いいねえ、退屈しなさそうだ。ボクも付き合うよ。Oh、事件までボクにふさわしく劇的だなんて"]
],next:"c1_1"},
"c1_1":{ch:1,bg:"classroom",bgm:"investigation",card:"第一章 ― 黒薔薇",lines:[
  ["n","翌日。学校は休校にならず、重い空気の中で授業が続いた。倒れた生徒は命に別状はなかったが、意識はまだ戻らない。"],
  ["n","放課後。三人は空き教室に集まった。詩織が黒板に、事件の情報を整然と書き出していく。"],
  ["s","整理しますわ。被害者は音楽科の二年生。現場には黒く染められた薔薇と、破られた出席簿のページ"],
  ["s","出席簿のページは、被害者のクラスの一枚だけが破られていました"],
  ["i","薔薇を黒く染めるなんて、手間のかかることをするね。まるで舞台装置だ"],
  ["p","犯人は、なぜこんな目立つ真似を？"],
  ["s","目立つこと自体が目的、という可能性はありますわ。誰かに、見せつけたいのでしょうね"],
  ["i","ボクへの挑発だったりして？　黒薔薇なんて、ボクの名前そのものじゃないか"],
  ["s","自意識過剰ですわ。……ですが、その線も捨てきれませんの",null,"s:angry"],
  ["p","まずは、どこから調べる？"],
  ["s","現場の音楽室は立入禁止。ですから、調べられるのは周辺だけですわ",null,"s:normal"]
],choices:[{"t":"音楽室前の廊下を調べる","to":"c1_a","clue":"ink"},{"t":"生徒たちから話を聞く","to":"c1_b","clue":"keylog"}]},
"c1_a":{ch:1,bg:"corridor",bgm:"investigation",lines:[
  ["n","音楽室前の廊下。窓際の床に、黒い粉のような汚れが点々と落ちていた。"],
  ["p","これ……何かの染料？　指で触ると、簡単には落ちない"],
  ["s","植物を染めるための染料ですわね。薔薇をあれほど均一に黒く染めるには、相応の量が要ります"],
  ["i","学園で染料を置いてる場所なんて、限られるよね。美術室か、用務員室か"],
  ["s","ええ。犯人は学園の内部の人間か、内部をよく知る者。その可能性が高まりましたわ"],
  ["p","（手がかりメモ：黒い染料）"],
  ["n","廊下の端では、用務員の藤宮がモップをかけていた。こちらに気づくと、静かに会釈をした。"],
  ["j","……生徒さん、ここは危ないですよ。早く帰りなさい"],
  ["i","藤宮さん、いつもご苦労さま。あ、その指……黒いね"],
  ["j","……染料です。校内の備品を、染め直していましてね"],
  ["n","藤宮はそう言って、すぐに廊下の向こうへ去っていった。","clue:dyehand"]
],next:"c1_2"},
"c1_b":{ch:1,bg:"classroom",bgm:"investigation",lines:[
  ["n","教室に残っていた生徒たちに、事件当日の様子を聞いて回った。"],
  ["u","音楽室の鍵は、職員室で借りるのが普通だよ。でも当日、鍵は最初から開いてたって"],
  ["u","出席簿もね、被害者のクラスの分だけ、朝から職員室に無かったんだって"],
  ["p","朝から……？　じゃあ犯行は、放課後より前に準備されていた？"],
  ["s","鍵の貸出記録を確認しましたわ。昨夜、資料室の合鍵を借りた記録があります"],
  ["s","借り主の欄には――用務員、藤宮の名前がありましたわ"],
  ["i","用務員さんが夜に資料室？　掃除のためかもしれないけどね"],
  ["p","（手がかりメモ：合鍵の貸出記録）"],
  ["u","あ、そうだ。転入生のキミ、疑われてるらしいね。大変だねえ"],
  ["p","……ありがとう、心配してくれて"],
  ["s","気にすることはありませんわ。真実は必ず、記録の側に残ります"]
],next:"c1_2"},
"c1_2":{ch:1,bg:"corridor",bgm:"daily",lines:[
  ["n","夕方。帰り道の廊下で、棘薔薇がふと立ち止まった。"],
  ["i","あ……やっちゃった",null,"i:sad"],
  ["p","どうしたの？"],
  ["i","リボン。ほどけちゃったんだ。ボク、自分で結ぶのが致命的に下手でね"],
  ["n","後頭部の大きな黒いリボンが、だらりとほどけていた。それは彼の亡き母の形見だと、後で知った。","clue:ribbon"],
  ["s","……まったく。華園さん、少しじっとしてなさい"],
  ["i","え、詩織が結んでくれるの？",null,"i:surprise"],
  ["s","人目のある場所で、そのような姿を晒すのは学園の品位に関わりますから"],
  ["n","詩織の指が、器用にリボンを結んでいく。棘薔薇は少しだけ、照れたように目を逸らした。","cg:ribbon","i:sad"],
  ["i","……ありがとう。キレイに結べてる。さすが詩織だね"],
  ["s","ふん。当然ですわ",null,"s:smile"],
  ["p","（この時間、二人はずっと私と一緒だった。……このことが、後で重要になるなんて）"],
  ["n","その頃、職員室では第二の事件の準備が進んでいたことを、まだ誰も知らない。"],
  ["s","帰りましょう。明日は図書室の記録を当たりますわ",null,"s:normal,i:normal"],
  ["i","了解。じゃあ転入生、明日もボクの美しさに癒やされるといい"]
],next:"c2_1"},
"c2_1":{ch:2,bg:"library",bgm:"tension",card:"第二章 ― 名簿の順番",lines:[
  ["n","翌日の昼休み。今度は図書室で、生徒が倒れて発見された。","fx:sting","s:surprise,i:surprise"],
  ["n","傍らには、やはり黒く染められた薔薇。そして破られた出席簿のページ。"],
  ["s","二人目……連続事件と見るべきですわね",null,"s:normal"],
  ["i","ねえ詩織、気づいた？　破られたページの枚数",null,"i:serious"],
  ["s","ええ。今回は三枚。前回も……三枚でしたわ"],
  ["p","同じ枚数。偶然じゃない？"],
  ["s","偶然で片付けるのは、分析ではありませんわ。被害者のクラスも、出席番号も違う。それなのに、破られるのは常に三枚"],
  ["i","つまり被害者は『今のクラス』で選ばれてないってことだね。別の名簿で選ばれてる"],
  ["s","その通りですわ、華園さん。冴えていますね"],
  ["i","Oh Beautiful!!!! ボクの直感は、いつも正しいのさ",null,"i:kime"],
  ["n","第二の被害者も命に別状はなかった。だが学校側の説明は「生徒の体調不良」で押し通されようとしていた。"],
  ["p","学校、隠してない……？"],
  ["s","……調べましょう。図書室には古い記録が残っていますわ",null,"s:normal,i:normal"]
],choices:[{"t":"図書室で古い出席簿を調べる","to":"c2_a","clue":"roster"},{"t":"現場の染料の跡を追う","to":"c2_b","clue":"ink"}]},
"c2_a":{ch:2,bg:"library",bgm:"investigation",lines:[
  ["n","図書室の最奥。埃を被った十年前の出席簿が、学年ごとに束ねられていた。"],
  ["s","十年前の二年三組……ありましたわ"],
  ["p","被害者と、今の学校に何の関係が？"],
  ["s","見てください。この名簿の三番目。名前の欄が、黒く塗り潰されています"],
  ["i","一番目と二番目も見てごらん。……今回の被害者たちの、名字と一致しない？",null,"i:serious"],
  ["p","え……本当だ。一人目の被害者は旧名簿の一番目の名字、二人目は二番目の名字と、親族みたいに似てる"],
  ["s","偶然ではありませんわ。被害者は、十年前の出席簿の順番で選ばれている"],
  ["s","そして三番目。黒く塗り潰された生徒こそ、この事件の中心にいるはずですわ","clue:roster"],
  ["i","塗り潰したのは学校かな。それとも……ご家族？"],
  ["n","出席簿の裏表紙には、かすれた文字で小さく書かれていた。『事故処理済』と。",null,"s:sad,i:sad"],
  ["p","事故……？"]
],next:"c2_2"},
"c2_b":{ch:2,bg:"corridor",bgm:"investigation",lines:[
  ["n","図書室から続く廊下。黒い染料の跡は、点々と階段の方へ続いていた。"],
  ["p","染料の跡、階段を下りてる。用務員室の方だ"],
  ["i","用務員室には染料の缶があったよね。花を染めるには十分な量だ",null,"i:serious"],
  ["s","ですが、それだけでは犯人と決めつけられませんわ。証拠は積み上げるものです"],
  ["n","階段の踊り場で、藤宮とすれ違った。彼は大きな段ボールを抱えていた。"],
  ["j","……また、調べ物ですか。熱心な生徒さんたちだ",null,"i:normal"],
  ["s","藤宮さん。十年前のことを、ご存知ですか？"],
  ["j","……さあ。私は、ただの用務員ですから"],
  ["n","彼の目が、一瞬だけ揺れた気がした。"],
  ["p","（手がかりメモ：黒い染料）"]
],next:"c2_2"},
"c2_2":{ch:2,bg:"classroom",bgm:"investigation",lines:[
  ["n","放課後の空き教室。黒板には、二つの事件の共通点が並んだ。"],
  ["s","黒い薔薇。破られた出席簿、三枚。旧名簿の順番。学校による『事故処理』"],
  ["i","ねえ、黒い薔薇ってさ。本当にボクへの挑発だと思う？",null,"i:serious"],
  ["p","どういうこと？"],
  ["i","ボクの名字は華園で、名前は棘薔薇。でもね、黒く染めた薔薇を置く理由が挑発なら、もっとボクに見せつけるはずだ。現場は、いつも人目につかない場所だよ"],
  ["s","……確かに。薔薇は『見せびらかすため』ではなく、『供えるため』に置かれているように見えますわ"],
  ["i","誰かへの、手向けの花なんじゃないかな"],
  ["p","供える……死んだ誰かに？"],
  ["n","教室に沈黙が落ちた。窓の外では、夕日が旧校舎の影を長く伸ばしていた。"],
  ["s","十年前、この学園で生徒が死んでいます。わたくしは……そう、思いますわ",null,"s:sad,i:sad"],
  ["p","思う、じゃなくて知ってる口ぶりだね"],
  ["s","……資料室へ行く前に、寄り道をしますわ。職員室前の掲示と、旧校舎の階段。確認したいことがありますの",null,"s:normal,i:normal"]
],choices:[{"t":"職員室前の掲示と旧校舎の階段を調べる","to":"c2_c"},{"t":"寄り道せず、まっすぐ資料室へ向かう","to":"c3_1"}]},
"c2_c":{ch:2,bg:"corridor",bgm:"investigation",lines:[
  ["n","職員室前の掲示ケースの奥。古い職員メモの写しが、なぜか今も残されていた。"],
  ["s","『澪の件、生徒に聞き取りをするな。評議員会の決定に従うこと』……評議員会。西園寺と、華園の名がありますわ","clue:memo10"],
  ["i","隠したのは学校だけじゃないって、ここでも裏付けが取れたね"],
  ["n","次に三人は、立入禁止のロープの手前から旧校舎の階段を調べた。"],
  ["p","手すりに、古い傷が何本もついてる。一人で落ちた人の傷じゃないみたいだ"],
  ["s","ええ。誰かともみ合った痕跡に見えますわ。『本人の不注意』という記録とは、食い違います","clue:stair"],
  ["i","澪は、誰かとここで言い争っていたんだね",null,"s:sad,i:sad"],
  ["s","この二つは、決定的ですわ。真実を『事故』で終わらせないための、大事な証拠になります"],
  ["p","（手がかりメモ：十年前の職員メモ／旧校舎の階段の傷）"],
  ["n","三人は資料室へ向かった。十年前の真実まで、あと少しだった。"]
],next:"c3_1"},
"c3_1":{ch:3,bg:"archive",bgm:"sorrow",card:"第三章 ― 十年前の写真",lines:[
  ["n","資料室。夕日の差す埃っぽい部屋に、十年分の記録が眠っていた。"],
  ["s","十年前に事故として処理された記録は……ここですわ"],
  ["n","薄いファイルの中に、一枚の写真が挟まっていた。文化祭の日の、笑顔の生徒たち。","cg:mio","s:sad,i:sad"],
  ["p","真ん中の子……黒い薔薇を抱えてる"],
  ["s","藤宮澪。十年前に、旧校舎の階段から転落して亡くなった生徒です","clue:photo"],
  ["i","黒い薔薇が、好きだったんだね。この子"],
  ["n","――黒薔薇は、棘薔薇への挑発ではなかった。故人の、一番好きな花だったのだ。"],
  ["s","記録には『本人の不注意による事故』とあります。ですが当時、彼女はいじめの相談を教師にしていた形跡がある"],
  ["i","学校は隠したんだ。西園寺と華園の両家も、学園の評議員として、その処理に判を押した"],
  ["s","……ええ。わたくしは、家で聞かされていました。『星蘭学園に幽霊はいない。あれは事故だった』と、何度も"],
  ["p","だから、旧校舎の前で言い切ったんだね。「幽霊なんていない」って","clue:ghost"],
  ["s","わたくしはずっと、その言葉を信じようとしてきました。……でも、もう目を逸らしませんわ",null,"s:normal"],
  ["i","詩織。キミのそういうところ、ボクは美しいと思うよ",null,"i:normal"],
  ["s","……今は、そういうことを言っている場合では……ありがとう",null,"s:smile"],
  ["n","ファイルの最後のページ。用務員として今年採用された職員の履歴書が、なぜか一緒に綴じられていた。","cg:off"],
  ["p","藤宮誠一……澪と、同じ名字",null,"s:surprise,i:surprise"],
  ["i","兄、だね。用務員の藤宮さんは、澪のお兄さんだ",null,"s:normal,i:serious"]
],next:"c3_2"},
"c3_2":{ch:3,bg:"classroom",bgm:"investigation",lines:[
  ["n","資料室を出た後、詩織は自分の手帳を静かに開いた。完璧に書き込まれた、彼女の時間割メモだった。"],
  ["p","すごい……分単位で予定が詰まってる"],
  ["s","当然ですわ。……ですが、見てください。ここに、毎日ひとつだけ空白がありますでしょう"],
  ["i","午後四時から四時半。詩織らしくないね。予定を入れ忘れるなんて"],
  ["s","入れ忘れたのではありません。その時間帯にだけ、予定を『思い出せない』のです"],
  ["p","思い出せない？"],
  ["s","その時間、わたくしの机には時々、差出人のないメモが入っていました。『今日も完璧でしたね』『努力は、誰かが見ています』と"],
  ["i","……犯人は、その空白の時間に、詩織を試していたんだ。キミが十年前のことをどこまで知っているか、観察していた",null,"i:serious"],
  ["s","ええ。わたくしは最初から、犯人の視界の中にいたのですわ","clue:blank","s:sad"],
  ["n","詩織の指先が、わずかに震えていた。完璧な令嬢の、初めて見る弱さだった。","clue:testnote"],
  ["p","西園寺さん。……もう一人で抱えなくていいよ"],
  ["s","……ふふ。転入生に心配されるなんて、不覚ですわね。ですが、悪くありませんわ",null,"s:smile"],
  ["i","ボクたち三人で終わらせよう、この事件。あの子の名前を、ちゃんと呼べるようにね",null,"s:normal,i:normal"]
],next:"c3_3"},
"c3_3":{ch:3,bg:"corridor",bgm:"tension",castJ:true,lines:[
  ["n","帰り際、用務員室の前を通ると、扉が半開きになっていた。"],
  ["n","中では藤宮が、黒い薔薇を一輪、手で染めていた。","fx:flash"],
  ["j","……見ましたか",null,"s:surprise,i:surprise"],
  ["p","藤宮さん、あなたは……"],
  ["j","澪はね、黒い薔薇が好きだったんです。『黒くても、花は花だ』って。あの日も、文化祭で配るはずだったんですよ",null,"s:normal,i:serious"],
  ["j","事故？　違います。あの子は追い詰められて、階段に一人でいた。学校は記録を塗り潰し、両家は判を押した"],
  ["s","……その通りですわ。記録は、そう語っています"],
  ["j","次の名前は、もう決まっているんです。名簿の三番目は塗り潰された。だから四番目……いえ、最後は特別ですよ"],
  ["i","藤宮さん。ボクたちを試すのは、もう終わりにしよう"],
  ["j","……明日、放課後。旧校舎で待っています。全部、終わらせましょう"],
  ["n","藤宮は静かに扉を閉めた。黒い染料の匂いだけが、廊下に残った。","clue:dyehand"]
],next:"c4_1"},
"c4_1":{ch:4,bg:"rooftop",bgm:"tension",card:"第四章 ― 最後の標的",lines:[
  ["n","翌日。屋上。三人は藤宮の言葉を反芻していた。"],
  ["s","『最後は特別』。旧名簿の四番目は、華園家の親族の名字ですわ"],
  ["i","つまり最後の標的は、ボクだね",null,"i:serious"],
  ["p","え……！",null,"s:surprise"],
  ["i","Oh、怖い顔しないで。ボクは美しいから狙われるのさ。……なんて、冗談だよ",null,"i:normal"],
  ["s","華園さん。あなたは今日一日、絶対に一人になってはいけませんわ",null,"s:angry"],
  ["i","分かってる。でもね、藤宮さんは旧校舎で待つと言った。行かなければ、彼はまた別の誰かを狙うよ",null,"s:normal,i:serious"],
  ["s","行きますわ。ただし、三人で、です"],
  ["p","藤宮さんを止めるには、証拠が要る。手がかりは、どれだけ集まった？"],
  ["n","手帳を開き、集めた手がかりを数える。推理の成否は、その数にかかっていた。"],
  ["i","ねえ転入生。放課後、ボクのリボンの予備を教室に忘れたんだ。取ってきてくれる？　ボクはここで待ってるから",null,"i:normal"],
  ["s","……華園さん、それは――",null,"s:surprise"]
],choices:[{"t":"棘薔薇を一人にせず、すぐ止める","to":"c4_2"},{"t":"頼みを聞いて、教室へ取りに行く","to":"c4_bad1"}]},
"c4_2":{ch:4,bg:"rooftop",bgm:"investigation",lines:[
  ["i","……あれ、鋭いね転入生"],
  ["p","こんな時に一人になるなんて、絶対ダメだよ"],
  ["s","その通りですわ。華園さん、あなたは自分の命を、もっと大切になさい"],
  ["i","詩織に心配されちゃった。Oh Beautiful!!!! ……ありがとう、二人とも",null,"i:kime"],
  ["n","棘薔薇のリボンが風で揺れた。第一章で詩織が結び直した、そのリボンが。","clue:ribbonwho;cg:ribbon","s:smile,i:sad"],
  ["s","思い出しましたわ。最初の事件の時刻、華園さんはわたくしたちと一緒にいて、リボンを結び直していました",null,"s:normal"],
  ["s","つまり華園さんには、完全なアリバイがある。疑う余地など、最初からなかったのですわ"],
  ["i","ボクが犯人じゃない証拠が、リボンだったなんてね。母さんも驚いてるだろうな"],
  ["n","放課後が近づく。旧校舎で、十年越しの対決が待っていた。"]
],next:"fin1"},
"c4_bad1":{ch:4,bg:"night",bgm:"tension",lines:[
  ["n","教室へ向かったあなたが屋上へ戻った時、もう棘薔薇の姿はなかった。","fx:sting"],
  ["s","華園さん……！　リボン、リボンが落ちていますわ！",null,"s:surprise,i:off"],
  ["n","屋上のフェンス際。ほどけた黒いリボンと、黒く染められた薔薇が残されていた。","fx:shake"],
  ["p","嘘……私が目を離したから……"],
  ["s","探しますわ、今すぐ……！　華園さん、返事をなさい、華園さん！",null,"s:sad,i:off"],
  ["n","返事はなかった。出欠を取る声だけが、夕闇の校舎に虚しく響いた。"]
],ending:"bad"},
"fin1":{ch:5,bg:"night",bgm:"finale",card:"終章 ― 推理",castJ:true,lines:[
  ["n","放課後。旧校舎。十年前に藤宮澪が落ちた階段の前で、藤宮誠一は静かに立っていた。","cg:rooftop","i:serious"],
  ["j","来ましたね。……澪も、ここで最期に立っていたんです"],
  ["s","藤宮さん。連続事件の犯人は、あなたですわね",null,"s:angry"],
  ["j","証拠は？　感情だけでは、私は捕まりませんよ"],
  ["i","じゃあ始めようか。転入生、キミの推理で。ボクたちの集めた手がかりが、キミの武器だ",null,"s:normal,i:serious"],
  ["p","（落ち着け。手がかりは手帳の中にある。犯人を名指しする）"]
],choices:[{"t":"用務員・藤宮誠一だと名指しする","to":"fin2","minClues":12,"toLow":"fin_low"},{"t":"担任教師だと名指しする","to":"end_wrong"},{"t":"同級生の誰かだと名指しする","to":"end_wrong"}]},
"fin_low":{ch:5,bg:"night",bgm:"finale",castJ:true,lines:[
  ["p","犯人は、藤宮さん、あなたです"],
  ["j","……証拠は、それだけですか？　染料も鍵も、仕事で触れるものばかりだ"],
  ["j","澪のためにも、もっと完璧に暴いてほしかったですね"],
  ["s","待ってください、藤宮さん……！",null,"s:surprise"],
  ["n","藤宮は闇の中へ消えた。手がかりは、あと少しのところで足りなかった。"]
],ending:"wrong"},
"fin2":{ch:5,bg:"night",bgm:"finale",castJ:true,lines:[
  ["p","証拠は揃っています。黒い染料、合鍵の記録、旧名簿の順番、そして十年前の写真","cg:rooftop"],
  ["p","被害者は旧名簿の順番で選ばれた。黒薔薇は挑発じゃない。澪さんの好きだった花です"],
  ["s","空白の時間にわたくしを試していたのも、あなたですわね。……もう、逃げられませんわ",null,"s:angry"],
  ["j","……はは。完璧だ。澪の時、誰もそこまで調べてくれなかったのに"],
  ["j","私は罰を受けるでしょう。でも、ひとつだけ選ばせてください。……いえ、選ぶのは西園寺さん、あなたです"],
  ["j","十年前の真実は、あなたの家の名前も傷つける。それでも、表に出しますか？"],
  ["i","詩織。ボクはどっちでも、キミの隣にいるよ",null,"s:normal,i:serious"],
  ["s","……わたくしが、決めますわ",null,"s:sad"]
],choices:[{"t":"真実を公表する","to":"end_truth"},{"t":"家の名誉のため、真実を葬る","to":"end_cover"}]},
"end_truth":{ch:5,bg:"night",bgm:"ending",castJ:true,lines:[
  ["s","公表しますわ。西園寺の名は、隠蔽の上に立つ名ではありません"],
  ["s","藤宮澪さんの死は事故ではなかった。その記録を、正しますわ"],
  ["j","……ありがとう。澪、聞こえるか。やっと、名前を呼んでもらえたな",null,"s:smile"],
  ["i","Oh Beautiful!!!! これが、ボクたちの答えだね",null,"s:normal,i:kime"],
  ["p","（事件は終わった。疑いも、晴れた）"],
  ["n","後日、学園は十年前の出来事を正式に謝罪し、旧校舎には澪の名前を刻んだ小さな花壇が作られた。黒い薔薇が、そっと手向けられていた。"]
],ending:"truth"},
"end_cover":{ch:5,bg:"night",bgm:"sorrow",castJ:true,lines:[
  ["s","……この件は、わたくしが家と話し、静かに処理しますわ",null,"s:sad"],
  ["j","そうですか。……結局、大人は皆、同じなんですね"],
  ["i","詩織……本当に、それでいいの？",null,"s:sad,i:sad"],
  ["s","黙ってください、華園さん。……わたくしにも、守るべきものがあるのです",null,"s:angry"],
  ["n","藤宮は学園を去り、事件は表向き『模倣犯騒ぎ』として幕を閉じた。"],
  ["n","十年前の死は、再び事故のまま、記録の闇に沈んだ。"]
],ending:"cover"},
"end_wrong":{ch:5,bg:"night",bgm:"sorrow",castJ:true,lines:[
  ["p","犯人は……その人です"],
  ["s","……根拠が、足りませんわ",null,"s:sad"],
  ["j","（遠くで、誰かが静かに笑った気がした）"],
  ["n","名指しされた者は深く傷つき、真犯人は闇に紛れた。"],
  ["n","翌週、新しい黒薔薇が再び学園に届いたという。"]
],ending:"wrong"}
};
/*STORY-DATA-END*/

/* ================= AUDIO (all synthesized, no files) ================= */
var AudioSys = (function(){
  var ctx=null, bgmGain=null, seGain=null, timer=null, step=0, current=null, started=false;
  var cfg={bgmOn:true,seOn:true,bgmVol:0.5,seVol:0.6};
  /* Each track: drone root freq, chord progression (freq arrays), melody pool, step seconds, wave */
  var N={A2:110,B2:123.47,C3:130.81,D3:146.83,E3:164.81,F3:174.61,G3:196,A3:220,B3:246.94,C4:261.63,D4:293.66,E4:329.63,F4:349.23,G4:392,A4:440,B4:493.88,C5:523.25,D5:587.33,E5:659.25};
  var TRACKS={
    title:{root:55,vol:.5,step:1.15,chords:[[N.A3,N.C4,N.E4],[N.F3,N.A3,N.C4],[N.C3*2,N.E4,N.G4],[N.G3,N.B3,N.D4]],mel:[N.E4,N.A4,N.G4,N.E4,N.C4,N.D4],wave:"triangle"},
    daily:{root:65.41,vol:.34,step:.95,chords:[[N.C4,N.E4,N.G4],[N.F3*2,N.A3,N.C4],[N.A3,N.C4,N.E4],[N.G3,N.B3,N.D4]],mel:[N.E4,N.G4,N.A4,N.G4,N.E4,N.D4,N.C4],wave:"sine"},
    investigation:{root:49,vol:.4,step:1.0,chords:[[N.D3*2,N.F3,N.A3],[N.B2*2,N.D4,N.F4],[N.C3*2,N.E4,N.G4],[N.A2*2,N.C4,N.E4]],mel:[N.F4,N.E4,N.D4,N.A3,N.B3,N.D4],wave:"triangle"},
    tension:{root:46.25,vol:.52,step:.62,chords:[[N.F3*2,N.A3,N.C4],[N.F3*2,N.G3,N.B3],[N.E3*2,N.G3,N.B3],[N.D3*2,N.F3,N.A3]],mel:[N.C4,N.B3,N.A3,N.B3],wave:"sawtooth"},
    sorrow:{root:55,vol:.42,step:1.3,chords:[[N.A3,N.C4,N.E4],[N.F3,N.A3,N.C4],[N.D3*2,N.F3,N.A3],[N.E3*2,N.G3,N.B3]],mel:[N.E4,N.C4,N.D4,N.E4,N.A3],wave:"sine"},
    finale:{root:49,vol:.55,step:.78,chords:[[N.D3*2,N.F3,N.A3],[N.B2*2,N.D4,N.F4],[N.G3,N.B3,N.D4],[N.A2*2,N.C4,N.E4]],mel:[N.D4,N.F4,N.A4,N.G4,N.F4,N.D4],wave:"triangle"},
    ending:{root:65.41,vol:.4,step:1.25,chords:[[N.C4,N.E4,N.G4],[N.A3,N.C4,N.E4],[N.F3,N.A3,N.C4],[N.G3,N.B3,N.D4]],mel:[N.G4,N.E4,N.C4,N.D4,N.E4],wave:"sine"}
  };
  function ensure(){
    try{
      if(ctx) { if(ctx.state==="suspended") ctx.resume(); return true; }
      var AC=window.AudioContext||window.webkitAudioContext; if(!AC) return false;
      ctx=new AC();
      bgmGain=ctx.createGain(); bgmGain.gain.value=0; bgmGain.connect(ctx.destination);
      seGain=ctx.createGain(); seGain.gain.value=cfg.seOn?cfg.seVol*0.5:0; seGain.connect(ctx.destination);
      return true;
    }catch(e){ return false; }
  }
  function tone(freq,t0,dur,type,vol,dest){
    try{
      var o=ctx.createOscillator(), g=ctx.createGain();
      o.type=type; o.frequency.value=freq;
      g.gain.setValueAtTime(0,t0);
      g.gain.linearRampToValueAtTime(vol,t0+0.03);
      g.gain.exponentialRampToValueAtTime(0.0001,t0+dur);
      o.connect(g); g.connect(dest||bgmGain); o.start(t0); o.stop(t0+dur+0.05);
    }catch(e){}
  }
  function tick(){
    try{
      if(!ctx||!current) return;
      var tr=TRACKS[current]; if(!tr) return;
      var t=ctx.currentTime+0.06;
      var chord=tr.chords[step%tr.chords.length];
      if(step%4===0) tone(tr.root,t,tr.step*4.2,"sine",0.16); /* low drone */
      for(var i=0;i<chord.length;i++) tone(chord[i],t,tr.step*1.9,tr.wave,0.05);
      if(step%2===0){ var m=tr.mel[Math.floor(step/2)%tr.mel.length]; tone(m,t,tr.step*1.6,"sine",0.075); tone(m*2,t,tr.step*0.9,"sine",0.018); }
      step++;
    }catch(e){}
  }
  function play(name){
    try{
      if(!TRACKS[name]) return;
      if(!ensure()) return;
      started=true;
      if(name===current && timer) return;
      var tr=TRACKS[name];
      /* crossfade-ish: ramp down, swap progression, ramp up */
      if(bgmGain) bgmGain.gain.cancelScheduledValues(ctx.currentTime),
        bgmGain.gain.setValueAtTime(bgmGain.gain.value,ctx.currentTime),
        bgmGain.gain.linearRampToValueAtTime(0,ctx.currentTime+0.35);
      setTimeout(function(){
        try{
          current=name; step=0;
          if(timer) clearInterval(timer);
          tick();
          timer=setInterval(tick, tr.step*1000);
          if(bgmGain&&cfg.bgmOn) bgmGain.gain.linearRampToValueAtTime(cfg.bgmVol*tr.vol,ctx.currentTime+0.6);
        }catch(e){}
      }, timer?360:30);
    }catch(e){}
  }
  function applyCfg(){
    try{
      if(bgmGain&&ctx) bgmGain.gain.linearRampToValueAtTime(cfg.bgmOn&&current?(cfg.bgmVol*(TRACKS[current]?TRACKS[current].vol:.4)):0, ctx.currentTime+0.2);
      if(seGain&&ctx) seGain.gain.value=cfg.seOn?cfg.seVol*0.5:0;
    }catch(e){}
  }
  function se(kind){
    try{
      if(!cfg.seOn||!ensure()) return;
      var t=ctx.currentTime+0.02;
      if(kind==="click"){ tone(880,t,0.07,"square",0.05,seGain); }
      else if(kind==="hover"){ tone(1320,t,0.04,"sine",0.03,seGain); }
      else if(kind==="decide"){ tone(660,t,0.09,"square",0.06,seGain); tone(990,t+0.06,0.12,"square",0.05,seGain); }
      else if(kind==="clue"){ tone(1046,t,0.14,"sine",0.09,seGain); tone(1568,t+0.09,0.22,"sine",0.08,seGain); }
      else if(kind==="chapter"){ tone(392,t,0.5,"triangle",0.1,seGain); tone(523,t+0.12,0.6,"triangle",0.09,seGain); }
      else if(kind==="sting"){ tone(58,t,1.1,"sawtooth",0.22,seGain); tone(61.7,t,1.0,"sawtooth",0.18,seGain); }
      else if(kind==="flash"){ tone(180,t,0.28,"sawtooth",0.12,seGain); tone(90,t+0.03,0.35,"square",0.1,seGain); }
      else if(kind==="jingle"){ var seq=[523,659,784,1046]; for(var i=0;i<seq.length;i++) tone(seq[i],t+i*0.13,0.34,"triangle",0.09,seGain); }
    }catch(e){}
  }
  return {play:play,se:se,ensure:ensure,applyCfg:applyCfg,
    setCfg:function(c){ try{ for(var k in c) cfg[k]=c[k]; applyCfg(); }catch(e){} },
    getCfg:function(){ return cfg; },
    isMuted:function(){ return !cfg.bgmOn && !cfg.seOn; },
    TRACKS:TRACKS};
})();
/* ================= ENGINE ================= */
var SAVE_KEY="academyRequiemV1";
var store={save:null,endings:[],unlocked:[0],config:{speed:28,autoDelay:1700,bgmOn:true,seOn:true,bgmVol:0.5,seVol:0.6}};
try{ var raw=localStorage.getItem(SAVE_KEY); if(raw){ var p=JSON.parse(raw); if(p&&typeof p==="object"){ store.save=p.save||null; store.endings=p.endings||[]; store.unlocked=p.unlocked&&p.unlocked.length?p.unlocked:[0]; if(p.config) for(var kk in p.config) store.config[kk]=p.config[kk]; } } }catch(e){}
function persist(){ try{ localStorage.setItem(SAVE_KEY,JSON.stringify(store)); }catch(e){} }
AudioSys.setCfg(store.config);
var NAMES={n:"",s:"西園寺詩織",i:"華園棘薔薇",p:"あなた",j:"藤宮（用務員）",t:"担任",u:"生徒"};
/* Expression portrait sets (transparent standing art) */
var EXPR={
  s:{normal:"images/shiori_normal.png",angry:"images/shiori_angry.png",surprise:"images/shiori_surprise.png",sad:"images/shiori_sad.png",smile:"images/shiori_smile.png"},
  i:{normal:"images/ibara_normal.png",kime:"images/ibara_kime.png",surprise:"images/ibara_surprise.png",serious:"images/ibara_serious.png",sad:"images/ibara_sad.png"},
  j:{normal:"images/seiichi.png"}
};
var CGMAP={ribbon:"images/cg_ribbon.jpg",rooftop:"images/cg_rooftop.jpg",mio:"images/mio.jpg",key:"images/cg_key.jpg"};
var curExpr={s:"normal",i:"normal",j:"normal"};
(function(){ try{ for(var w in EXPR) for(var k in EXPR[w]){ var im=new Image(); im.src=EXPR[w][k]; } for(var c in CGMAP){ var im2=new Image(); im2.src=CGMAP[c]; } }catch(e){} })();
function showCG(name){ var src=CGMAP[name]; if(!src) return; var im=$("cgImg"); if(im.getAttribute("src")!==src) im.src=src; $("cgLayer").classList.add("show"); }
function hideCG(){ var l=$("cgLayer"); if(l) l.classList.remove("show"); }
function applyExpr(){
  [["s","portraitShiori"],["i","portraitIbara"],["j","portraitSeiichi"]].forEach(function(pair){
    var box=$(pair[1]); if(!box) return; var img=box.querySelector("img"); if(!img) return;
    var src=EXPR[pair[0]][curExpr[pair[0]]]; if(src&&img.getAttribute("src")!==src) img.src=src;
  });
}
var state=null, backlog=[], typeTimer=null, typing=false, fullText="", autoOn=false, autoTimer=null, skipOn=false;
function $(id){ return document.getElementById(id); }
function newState(scene){ return {scene:scene||"pro1",idx:0,clues:[],read:{},chapter:0}; }
function showScreen(id){
  ["titleScreen","chapterScreen","endingScreen","howtoScreen","gameScreen","resultScreen"].forEach(function(x){ $(x).classList.toggle("is-active",x===id); });
}
function toast(msg){ var t=$("toast"); t.textContent=msg; t.classList.add("show"); setTimeout(function(){ t.classList.remove("show"); },2400); }
function addClue(id){
  if(!CLUES[id]||state.clues.indexOf(id)>=0) return;
  state.clues.push(id); updateClueCount(); AudioSys.se("clue"); toast("手がかりを入手："+CLUES[id].name);
}
function updateClueCount(){ $("clueCount").textContent=state?("("+state.clues.length+")"):""; }
function fx(kind){
  try{
    if(kind==="shake"){ $("app").classList.remove("shake"); void $("app").offsetWidth; $("app").classList.add("shake"); }
    if(kind==="flash"){ $("flashLayer").classList.remove("go"); void $("flashLayer").offsetWidth; $("flashLayer").classList.add("go"); AudioSys.se("flash"); }
    if(kind==="sting"){ AudioSys.se("sting"); $("app").classList.remove("shake"); void $("app").offsetWidth; $("app").classList.add("shake"); }
    if(kind==="fade"){ $("fadeLayer").classList.add("go"); setTimeout(function(){ $("fadeLayer").classList.remove("go"); },800); }
  }catch(e){}
}
function setBg(name){ $("bgLayer").className="bg-"+name; var v=document.createElement("div"); v.className="bg-vignette"; var g=document.createElement("div"); g.className="bg-grain"; $("bgLayer").innerHTML=""; $("bgLayer").appendChild(v); $("bgLayer").appendChild(g); }
function renderLine(){
  var sc=STORY[state.scene]; if(!sc) return;
  if(state.idx>=sc.lines.length){ endScene(); return; }
  var line=sc.lines[state.idx], who=line[0], text=line[1], extra=line[2]||"";
  extra.split(";").forEach(function(tok){
    if(tok.indexOf("clue:")===0) addClue(tok.slice(5));
    else if(tok.indexOf("fx:")===0) fx(tok.slice(3));
    else if(tok.indexOf("cg:")===0){ var cn=tok.slice(3); if(cn==="off") hideCG(); else showCG(cn); }
  });
  /* expressions: line[3] = "s:angry,i:surprise" etc.; value "off" hides that portrait for this line */
  var hideFlags={};
  if(line[3]) String(line[3]).split(",").forEach(function(kv){
    var p=kv.split(":"); if(p.length!==2) return; var w=p[0], v=p[1];
    if(v==="off"){ hideFlags[w]=true; }
    else if(EXPR[w]&&EXPR[w][v]) curExpr[w]=v;
  });
  applyExpr();
  state.read[state.scene+":"+state.idx]=true;
  backlog.push({who:NAMES[who]||"",text:text}); if(backlog.length>400) backlog.shift();
  /* portraits */
  var ps=$("portraitShiori"), pi=$("portraitIbara"), pj=$("portraitSeiichi");
  var inGroup=(who==="s"||who==="i"||who==="p"||who==="j");
  var showS=inGroup&&!hideFlags.s, showI=inGroup&&!hideFlags.i;
  var showJ=inGroup&&!!sc.castJ&&!hideFlags.j;
  ps.classList.toggle("show",!!showS); pi.classList.toggle("show",!!showI); pj.classList.toggle("show",!!showJ);
  $("stage").classList.toggle("trio",!!showJ);
  ps.classList.toggle("dim",who!=="s"); pi.classList.toggle("dim",who!=="i"); pj.classList.toggle("dim",who!=="j");
  ps.classList.toggle("active",who==="s"); pi.classList.toggle("active",who==="i"); pj.classList.toggle("active",who==="j");
  var nb=$("nameBox"); nb.textContent=NAMES[who]||"　"; nb.className=who==="s"?"shiori":(who==="i"?"ibara":""); nb.id="nameBox";
  /* typewriter */
  fullText=text; typing=true; $("nextMark").style.opacity="0";
  var box=$("textBox"); box.textContent="";
  var speed=store.config.speed;
  if(speed<=0){ box.textContent=text; typing=false; $("nextMark").style.opacity="1"; afterLine(); return; }
  var i=0; clearInterval(typeTimer);
  typeTimer=setInterval(function(){
    i++; box.textContent=text.slice(0,i);
    if(i>=text.length){ clearInterval(typeTimer); typing=false; $("nextMark").style.opacity="1"; afterLine(); }
  },speed);
}
function afterLine(){
  if(autoOn){ clearTimeout(autoTimer); autoTimer=setTimeout(advance,store.config.autoDelay); }
  else if(skipOn){ var sc=STORY[state.scene]; var key=state.scene+":"+state.idx; if(sc&&state.idx<sc.lines.length){ clearTimeout(autoTimer); autoTimer=setTimeout(advance,60); } }
}
function endScene(){
  var sc=STORY[state.scene]; if(!sc) return;
  stopAutoSkip();
  if(sc.ending){ reachEnding(sc.ending); return; }
  if(sc.choices){ renderChoices(sc.choices); return; }
  if(sc.next){ goScene(sc.next); return; }
  showTitle();
}
function renderChoices(choices){
  var layer=$("choiceLayer"), box=$("choiceBox"); box.innerHTML="";
  choices.forEach(function(c){
    var b=document.createElement("button"); b.className="choice-btn"; b.textContent=c.t;
    b.addEventListener("mouseenter",function(){ AudioSys.se("hover"); });
    b.addEventListener("click",function(){
      AudioSys.se("decide"); layer.classList.add("hidden");
      if(c.clue) addClue(c.clue);
      var target=c.to;
      if(typeof c.minClues==="number" && state.clues.length<c.minClues && c.toLow) target=c.toLow;
      goScene(target);
    });
    box.appendChild(b);
  });
  layer.classList.remove("hidden");
}
function goScene(id){
  var sc=STORY[id]; if(!sc){ return; }
  state.scene=id; state.idx=0;
  curExpr={s:"normal",i:"normal",j:"normal"}; hideCG();
  if(typeof sc.ch==="number"){
    if(sc.ch>state.chapter||CHAPTERS[sc.ch]&&CHAPTERS[sc.ch].start===id) state.chapter=Math.max(state.chapter,sc.ch);
    if(store.unlocked.indexOf(sc.ch)<0){ store.unlocked.push(sc.ch); persist(); }
    state.chapter=sc.ch;
  }
  if(sc.bg) setBg(sc.bg);
  try{ if(sc.bgm) AudioSys.play(sc.bgm); }catch(e){}
  if(sc.card){ showChapterCard(sc.card, function(){ renderLine(); }); }
  else renderLine();
}
function showChapterCard(title,cb){
  $("chapterCardTitle").textContent=title;
  $("chapterCard").classList.add("show"); AudioSys.se("chapter");
  setTimeout(function(){ $("chapterCard").classList.remove("show"); if(cb) cb(); },1900);
}
function advance(){
  if(!$("gameScreen").classList.contains("is-active")) return;
  if(!$("choiceLayer").classList.contains("hidden")) return;
  if(typing){ clearInterval(typeTimer); typing=false; $("textBox").textContent=fullText; $("nextMark").style.opacity="1"; afterLine(); return; }
  AudioSys.se("click");
  state.idx++; renderLine();
}
function stopAutoSkip(){ autoOn=false; skipOn=false; $("btnAuto").classList.remove("on"); $("btnSkip").classList.remove("on"); clearTimeout(autoTimer); }
function reachEnding(id){
  if(store.endings.indexOf(id)<0){ store.endings.push(id); }
  store.save=null; persist();
  try{ AudioSys.play("ending"); AudioSys.se("jingle"); }catch(e){}
  var e=ENDINGS[id];
  $("resultKicker").textContent=e.title+" — 全4種中 "+store.endings.length+" 種到達";
  $("resultTitle").textContent=e.name;
  $("resultText").textContent=e.text;
  showScreen("resultScreen");
}
function startGame(scene,keepClues){
  backlog=[]; state=newState(scene||"pro1");
  showScreen("gameScreen"); updateClueCount();
  try{ AudioSys.ensure(); }catch(e){}
  goScene(state.scene);
}
function showTitle(){
  stopAutoSkip(); showScreen("titleScreen");
  try{ AudioSys.play("title"); }catch(e){}
  $("btnContinue").disabled=!store.save;
}
/* ---------- UI wiring ---------- */
$("dialogue").addEventListener("click",advance);
$("btnStart").addEventListener("click",function(){ AudioSys.se("decide"); startGame("pro1"); });
$("btnContinue").addEventListener("click",function(){
  if(!store.save) return; AudioSys.se("decide");
  state=store.save; backlog=store.save.backlog||[]; showScreen("gameScreen"); updateClueCount();
  var sc=STORY[state.scene]; if(sc){ if(sc.bg) setBg(sc.bg); try{ if(sc.bgm) AudioSys.play(sc.bgm); }catch(e){} }
  state.idx=Math.max(0,state.idx); renderLine();
});
$("btnChapters").addEventListener("click",function(){ AudioSys.se("click"); renderChapters(); showScreen("chapterScreen"); });
$("btnEndings").addEventListener("click",function(){ AudioSys.se("click"); renderEndings(); showScreen("endingScreen"); });
$("btnHowto").addEventListener("click",function(){ AudioSys.se("click"); showScreen("howtoScreen"); });
document.querySelectorAll("[data-back-title]").forEach(function(b){ b.addEventListener("click",function(){ AudioSys.se("click"); showTitle(); }); });
$("btnResultTitle").addEventListener("click",function(){ showTitle(); });
$("btnTitle").addEventListener("click",function(){ showTitle(); });
function renderChapters(){
  var box=$("chapterList"); box.innerHTML="";
  CHAPTERS.forEach(function(c){
    var b=document.createElement("button"); var unlocked=store.unlocked.indexOf(c.id)>=0;
    b.textContent=c.title; b.disabled=!unlocked;
    b.addEventListener("click",function(){ AudioSys.se("decide"); startGame(c.start); });
    box.appendChild(b);
  });
}
function renderEndings(){
  var box=$("endingList"); box.innerHTML="";
  Object.keys(ENDINGS).forEach(function(k){
    var got=store.endings.indexOf(k)>=0;
    var d=document.createElement("div"); d.className="ending-item"+(got?"":" locked");
    d.innerHTML=got?("<b>"+ENDINGS[k].title+"</b><br>"+ENDINGS[k].name):"<b>？？？</b><br>未到達";
    box.appendChild(d);
  });
}
$("btnClues").addEventListener("click",function(){
  AudioSys.se("click");
  var box=$("clueList"); box.innerHTML=state&&state.clues.length?state.clues.map(function(id){ return '<div class="clue-item"><b>'+CLUES[id].name+'</b><span>'+CLUES[id].desc+'</span></div>'; }).join(""):'<p class="panel-note">まだ手がかりはありません。</p>';
  $("cluePanel").classList.remove("hidden");
});
$("btnCloseClues").addEventListener("click",function(){ $("cluePanel").classList.add("hidden"); });
$("btnBacklog").addEventListener("click",function(){
  AudioSys.se("click");
  $("backlogList").innerHTML=backlog.map(function(b){ return '<div class="backlog-item"><b>'+(b.who||"")+'</b>'+b.text+'</div>'; }).join("")||'<p class="panel-note">まだ記録はありません。</p>';
  $("backlogPanel").classList.remove("hidden");
  $("backlogList").scrollTop=1e7;
});
$("btnCloseBacklog").addEventListener("click",function(){ $("backlogPanel").classList.add("hidden"); });
$("btnAuto").addEventListener("click",function(){ autoOn=!autoOn; skipOn=false; $("btnSkip").classList.remove("on"); $("btnAuto").classList.toggle("on",autoOn); AudioSys.se("click"); if(autoOn&&!typing) afterLine(); });
$("btnSkip").addEventListener("click",function(){ skipOn=!skipOn; autoOn=false; $("btnAuto").classList.remove("on"); $("btnSkip").classList.toggle("on",skipOn); AudioSys.se("click"); if(skipOn&&!typing) afterLine(); });
$("btnSave").addEventListener("click",function(){ if(!state) return; state.backlog=backlog; store.save=JSON.parse(JSON.stringify(state)); persist(); AudioSys.se("decide"); toast("保存しました"); });
$("btnLoad").addEventListener("click",function(){ if(!store.save){ toast("保存データがありません"); return; } $("btnContinue").click(); });
$("btnMute").addEventListener("click",function(){
  var c=AudioSys.getCfg(); var mute=!(c.bgmOn||c.seOn);
  if(mute){ store.config.bgmOn=true; store.config.seOn=true; } else { store.config.bgmOn=false; store.config.seOn=false; }
  AudioSys.setCfg(store.config); persist(); syncConfigUI(); toast(mute?"音声ON":"ミュート");
});
function syncConfigUI(){
  $("speedSelect").value=String(store.config.speed);
  $("autoSelect").value=String(store.config.autoDelay);
  $("bgmToggle").value=store.config.bgmOn?"on":"off";
  $("seToggle").value=store.config.seOn?"on":"off";
  $("bgmVolume").value=Math.round(store.config.bgmVol*100);
  $("seVolume").value=Math.round(store.config.seVol*100);
  $("btnMute").textContent=(store.config.bgmOn||store.config.seOn)?"音声ON":"ミュート中";
  $("btnMute").classList.toggle("on",!(store.config.bgmOn||store.config.seOn));
}
$("btnConfig").addEventListener("click",function(){ AudioSys.se("click"); syncConfigUI(); $("configPanel").classList.remove("hidden"); });
$("btnCloseConfig").addEventListener("click",function(){ $("configPanel").classList.add("hidden"); AudioSys.se("click"); });
$("speedSelect").addEventListener("change",function(){ store.config.speed=parseInt(this.value,10); persist(); });
$("autoSelect").addEventListener("change",function(){ store.config.autoDelay=parseInt(this.value,10); persist(); });
$("bgmToggle").addEventListener("change",function(){ store.config.bgmOn=this.value==="on"; AudioSys.setCfg(store.config); persist(); syncConfigUI(); });
$("seToggle").addEventListener("change",function(){ store.config.seOn=this.value==="on"; AudioSys.setCfg(store.config); persist(); syncConfigUI(); });
$("bgmVolume").addEventListener("input",function(){ store.config.bgmVol=this.value/100; AudioSys.setCfg(store.config); persist(); });
$("seVolume").addEventListener("input",function(){ store.config.seVol=this.value/100; AudioSys.setCfg(store.config); persist(); });
document.addEventListener("keydown",function(e){ if(e.key===" "||e.key==="Enter"){ if($("gameScreen").classList.contains("is-active")){ e.preventDefault(); advance(); } } });
/* first user gesture unlocks audio (autoplay policy) */
document.addEventListener("pointerdown",function once(){ try{ AudioSys.ensure(); AudioSys.play("title"); }catch(e){} document.removeEventListener("pointerdown",once); });
syncConfigUI();
showTitle();

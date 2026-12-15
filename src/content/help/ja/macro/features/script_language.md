# JavaScript または VBScript が利用可能 (特長)

マクロ言語に JavaScript または VBScript を利用しているため、HTML スクリプトや Windows
スクリプトを作成した経験がある方なら、EmEditor マクロも簡単に作成できます。経験がない方でも、EmEditor はキーボード操作をマクロ
ファイルとして保存することができるので、保存されたマクロから簡単に発展させることもできます。JavaScript または VBScript
を利用できるため、エラーのハンドリングは非常に柔軟であり、JavaScript なら、try { ... } catch(e) { ... }
と指定するだけで、例えば、ファイルのオープンに失敗した場合にもスクリプトの実行を中止せずに続行するなど、きめ細かい制御が可能です。また、[#language 指示子](../directive/language)を用いて、JavaScript または VBScript 以外の任意の ActiveScript を利用することもできます。

新しいマクロには、JavaScript をお勧めします。VBScript は Microsoft により非推奨とされ、将来の Windows から削除される予定です。また、Mac では VBScript のマクロを実行できません。

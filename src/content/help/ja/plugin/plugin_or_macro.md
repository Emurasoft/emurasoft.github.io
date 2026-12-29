# プラグインとマクロの使い分け

EmEditor の機能は、マクロとプラグインで拡張できます。ほとんどの作業は、マクロで十分です。 {{win}}

| | マクロ | プラグイン |
| --- | --- | --- |
| 言語 | JavaScript、VBScript など | C++ |
| 必要なもの | EmEditor のみ | Visual Studio |
| EmEditor Free | マクロを記録して実行できます | プラグインは読み込まれません |
| 変更とテスト | マクロを編集して実行する | DLL をビルドし、EmEditor を起動し直す |
| 速度 | ほとんどの作業に十分 | 1 文字ずつ、または 1 行ずつ処理する場合は、マクロより高速 |
| 独自のウィンドウ | メッセージ、[入力ボックス](../macro/tutorial/tutorial_input)、[メニュー](../macro/tutorial/tutorial_menu)のみ | Windows のすべてのコントロール、バー、ツール バー |
| イベント | ファイルを開いた時などの[イベント](../macro/tutorial/tutorial_events)で実行可能 | 文字の入力やカーソルの移動を含む、すべての[イベント](event/index) |
| 共有 | だれでも読んで変更できるテキスト ファイル | DLL ファイル |
| EmEditor for Mac | ほとんどのマクロが動作する | 自分で作成したプラグインは動作しない |

## マクロが適している場合

- 一連のコマンドの実行、検索、文字列の変更などを行う場合
- 内容を頻繁に変更する場合
- EmEditor for Mac も使用する場合

## プラグインが適している場合

- 文字の入力にすぐに反応する必要がある場合
- Windows のコントロールを含むウィンドウが必要な場合
- C++ のライブラリや Windows の関数を使用する場合
- 非常に大きなファイルを 1 文字ずつ処理する場合

両方を組み合わせることもできます。マクロからは [`ExecutePlugin`](../macro/editor/editor_executeplugin) でプラグインを実行でき、プラグインからは [`Editor_RunMacro`](macro/editor_runmacro) でマクロを実行できます。

## 関連項目

- [最初のプラグインを作成する (チュートリアル)](tutorial/first_plugin)
- [マクロ リファレンス](../macro/index)
- [マクロをプラグインに書き換える (チュートリアル)](tutorial/from_macro)
- [サンプル プラグイン](samples)
- [プラグインに関するよくある質問](faq)
- [AI を使用してプラグインを作成する (チュートリアル)](tutorial/with_ai)

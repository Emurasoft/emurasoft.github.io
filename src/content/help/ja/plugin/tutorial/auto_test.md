# プラグインを自動的にテストする (チュートリアル)

プラグインを変更した後は、さまざまな文字列で正しく動作するかどうかを毎回確認する必要があります。マクロを使用すると、この確認を数秒で行うことができます。 {{win}}

## マクロ

次のマクロは、[文字列を取得、変更する (チュートリアル)](text)の最初の例をテストします。この例は、選択した文字列を引用符で囲みます。マクロは、Unicode サイン (BOM) 付きの UTF-8 で、`test.jsee` という名前で保存してください。

```js
#language = "V8"
// いくつかの文字列でプラグインを実行し、結果をファイルに書き込む。
const FOLDER = ScriptFullName.replace(/[^\\]*$/, "");   // このマクロがあるフォルダー
const PLUGIN = FOLDER + "x64\\Debug\\MyPlugin.dll";
const RESULT = FOLDER + "result.txt";
let strLog = "";
let nFailed = 0;

function test(strName, strText, strExpected) {
  editor.NewFile();
  document.write(strText);
  document.selection.SelectAll();
  editor.ExecutePlugin(PLUGIN, eePluginAbsolutePath);
  const bOK = (document.Text == strExpected);
  if (!bOK) nFailed++;
  strLog += `${bOK ? "OK    " : "FAILED"} ${strName}\r\n`;
  if (!bOK) strLog += `  expected: ${strExpected}\r\n  result:   ${document.Text}\r\n`;
  document.Saved = true;   // 文書を閉じる時に確認メッセージを表示しない
  document.close();
}

test("one word", "abc", "\"abc\"");
test("Japanese", "日本語", "\"日本語\"");
test("two lines", "a\r\nb", "\"a\r\nb\"");

editor.NewFile();
document.write(strLog + `failed: ${nFailed}\r\n`);
document.Save(RESULT);
editor.ExecuteCommandByID(4119);   // すべての文書と EmEditor を閉じる
```

このマクロは、DLL ファイルがマクロのフォルダーの下の `x64\Debug` フォルダーにあるものとします。別のフォルダーに作成される場合は、`PLUGIN` を変更してください。DLL が EmEditor の `PlugIns` フォルダーにないため、`eePluginAbsolutePath` フラグが必要です。

`test` 関数は、文字列を含む文書を作成し、すべてを選択してプラグインを実行した後、文書の内容を期待される文字列と比較します。`result.txt` ファイルには、テストごとに 1 行ずつ結果が書き込まれます。

```text
OK     one word
OK     Japanese
OK     two lines
failed: 0
```

## マクロを実行する

1. プラグインをビルドし、[\[プラグインの設定\]](../../cmd/tools/customize_plug_ins)で一度だけ追加します。`ExecutePlugin` で実行できるのは、この一覧にあるプラグインだけです。
2. 次のコマンドを実行します。

```text
"C:\Program Files\EmEditor\EmEditor.exe" /sp /mf "C:\Projects\MyPlugin\test.jsee"
```

3. EmEditor が終了したら、`result.txt` を開きます。

`/sp` を指定すると、EmEditor が独立したプロセスとして起動するため、テストによって、開いている文書が変更されることはありません。`/mf` は、マクロを実行します。Visual Studio のプロジェクトの設定で、このコマンドを **ビルド イベント > ビルド後のイベント** に追加すると、ビルドのたびにテストが実行されます。

## テストする内容

- 空の文書と空の行
- 複数行の選択範囲と、何も選択していない状態
- 絵文字など、2 つの `WCHAR` で構成される文字
- 改行コードが LF のファイルと、CSV ファイル
- プラグインを実行した後の「元に戻す」

プラグインがメッセージ ボックスやダイアログ ボックスを開くと、テストが停止します。これらは、ユーザーがプラグインを実行した場合だけ表示するようにしてください。マクロからは、代わりに `eePluginUserMessage` フラグを指定した [`ExecutePlugin`](../../macro/editor/editor_executeplugin) でメッセージを送ることができます。[マクロやほかのプラグインとデータをやり取りする (チュートリアル)](messages)を参照してください。

## 計算の部分を別にテストする

文字列の変換など、EmEditor を必要としない部分は、`std::wstring` のパラメーターを受け取る関数に分けてください。こうすると、通常のテスト プロジェクトで、EmEditor を使用せずにテストできます。サンプルの [CharacterCount](https://github.com/Emurasoft/CharacterCount) では、GoogleTest を使用してこの方法でテストしています。

## 関連項目

- [ビルドとデバッグ (チュートリアル)](build_debug)
- [プラグインが動作しない場合は (チュートリアル)](troubleshoot)
- [コマンド ラインからマクロを実行する (チュートリアル)](../../macro/tutorial/tutorial_commandline)
- [コマンド ラインからビルドする (チュートリアル)](command_line)

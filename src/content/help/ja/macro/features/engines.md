# JScript と V8 (特長) {{win}}

EmEditor for Windows は、JavaScript のマクロを 2 つのエンジンのどちらかで実行します。既定の JScript と、V8 です。EmEditor for Mac は独自の JavaScript エンジンを使用し、`#language = "V8"` を指定したマクロは実行できません。[Mac のマクロ](../../howto/mac/mac_macros)を参照してください。

## エンジンの選び方

| | JScript | V8 |
| --- | --- | --- |
| 言語 | Internet Explorer 8 の JavaScript (JScript 5.8) | 最新の Web ブラウザーと同じ JavaScript |
| `let`、`const`、`=>`、テンプレート リテラル、`class`、`async` | × | ○ |
| `map`、`filter`、`trim`、`Promise` | × | ○ |
| `Scripting.FileSystemObject` など、Windows のオブジェクトを使用する `ActiveXObject` | ○ | × |
| `fetch` | × | ○ |
| [非同期](../directive/async)での実行 | ○ | × |
| 大文字と小文字 | EmEditor の名前は、`redraw` のように間違えて書いても、多くの場合は動作する | `Redraw` のように正確に書く必要がある |
| 必要なもの | なし | Microsoft Edge WebView2 |

- `ActiveXObject` でファイルなどの Windows のオブジェクトを使用するマクロでは、JScript を使用します。
- そのほかの場合は、V8 を使用します。Web ページや AI から新しい書き方の JavaScript をコピーする場合は、特に V8 が適しています。

WebView2 を使用できない場合、マクロは JScript で実行されます。

## エンジンを選択するには

マクロの最初の行に、エンジンを書きます。

```javascript
#language = "V8"
```

または

```javascript
#language = "JScript"
```

この行がないマクロは、\[マクロのカスタマイズ\] ダイアログ ボックスの [\[オプション\] ページ](../../dlg/macro_customize/options/index)にある \[JavaScript エンジンとして V8 を使用する\] の設定に従って実行されます。この設定は人によって異なるため、ほかの人に渡すマクロには、必ずこの行を書いてください。

## V8 を使用する場合の注意

- **EmEditor の名前。** `status`、`Top`、`Width`、`document`、`editor` など、[`Window` オブジェクト](../window/index)の名前は、`{ status: 1 }` のようなキーや、マクロの変数や関数の名前としても使用できます。このような変数を宣言した関数やブロックの中では、その名前は EmEditor のものではなく、宣言した変数を表します。
- **Version 26.5.3 以前での名前。** これらのバージョンの V8 のマクロでは、上記の名前を、引用符で囲まないキーや、変数の名前として使用できません。また、バッククォートの中の通常の文字列も変更され、`` `the document` `` は `` `the __ee.document` `` になります。これらのバージョンでも実行するマクロでは、`{ "status": 1 }` と書き、変数には別の名前を付け、このような文字列は引用符で囲んでください。
- **構文エラー。** エラーの原因と行を示すメッセージが表示されます。Version 26.5.3 以前の場合や、WebView2 のバージョンが非常に古い場合は、メッセージを表示せずにマクロが終了します。
- **コレクション。** `editor.Documents` など、EmEditor のコレクションには `for...of` を使用できません。`Count` と `Item`、または `Enumerator` オブジェクトを使用してください。
- **非同期の処理。** マクロは最後の行を実行すると終了し、`await` や `setTimeout` の完了を待ちません。完了を待つには、[`KeepRunning` プロパティ](../shell/keep_running)を `true` に設定します。

## 関連項目

- [\#language 指示子 (スクリプト指示子)](../directive/language)
- [Web からデータを取得する (チュートリアル)](../tutorial/tutorial_fetch)
- [Windows Script Host のオブジェクトを利用 (特長)](windows_scripting_host)
- [VBScript のマクロを JavaScript に書き換える (チュートリアル)](../tutorial/tutorial_vbscript)

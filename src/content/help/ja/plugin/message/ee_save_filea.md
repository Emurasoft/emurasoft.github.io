# EE\_SAVE\_FILEA

文書を指定するファイルに保存します。ファイル名は、ANSI文字列で指定します。このメッセージを直接送るか、 [Editor\_DocSaveFileA インライン関数](../macro/editor_docsavefilea)、または
[Editor\_SaveFileA インライン関数](../macro/editor_savefilea) を使うことができます。

```cpp
EE_SAVE_FILEA
wParam = MAKEWPARAM( bReplace, (iDoc)+1 );
lParam = (LPARAM) (LPSTR) szFileName;
```

## パラメーター

`iDoc`

対象となる文書のタブのインデックスを指定します。タブの分割ウィンドウに 2 つの文書がある場合は、アクティブな文書を対象とします。wParam の上位ワードには 1 を基底とするインデックスを指定します。wParam の上位ワードが 0 の場合、現在アクティブな文書を対象とします。

`bReplace`

名前を付けて保存する場合は TRUE を指定します。EmEditor が保持するファイル名と、EmEditor のウィンドウに表示されるタイトルが変更されます。コピーを保存する場合は FALSE を指定します。EmEditor が保持するファイル名は変更されません。

`szFileName`

保存するファイル名をフルパスで指定します。このパラメーターが NULL の場合、「名前を付けて保存」ダイアログ ボックスが表示され、ユーザーにファイル名を指定させます。

## 戻り値

成功すると 0 以外を返します。失敗すると 0 を返します。

## バージョン

Version 3.00 以上で利用できます。ただし、iDoc パラメーターは Version 5.00 以上で利用できます。

# Editor\_SaveFileA

現在アクティブな文書を指定するファイルに保存します。ファイル名は、ANSI文字列で指定します。このインライン関数を使うか、または
[EE\_SAVE\_FILEA メッセージ](../message/ee_save_filea) を直接送ることができます。

```cpp
BOOL Editor_SaveFileA( HWND hwnd, BOOL bReplace, LPSTR szFileName );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`bReplace`

名前を付けて保存する場合は TRUE を指定します。EmEditor が保持するファイル名と、EmEditor のウィンドウに表示されるタイトルが変更されます。コピーを保存する場合は FALSE を指定します。EmEditor が保持するファイル名は変更されません。

`szFileName`

保存するファイル名をフルパスで指定します。このパラメーターが NULL の場合、「名前を付けて保存」ダイアログ ボックスが表示され、ユーザーにファイル名を指定させます。

## 戻り値

成功すると 0 以外を返します。失敗すると 0 を返します。

## バージョン

Version 3.00 以上で利用できます。

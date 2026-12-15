# Editor\_DocSaveFileA

指定する文書を指定するファイルに保存します。ファイル名は、ANSI文字列で指定します。このインライン関数を使うか、または
[EE\_SAVE\_FILEA メッセージ](../message/ee_save_filea) を直接送ることができます。

```cpp
BOOL Editor_DocSaveFileA( HWND hwnd, int iDoc, BOOL bReplace, LPSTR szFileName );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`iDoc`

対象となる文書の 0 を基底とするインデックスを指定します。-1 を指定すると、現在アクティブな文書を対象とします。

`bReplace`

名前をつけて保存する場合は TRUE を、コピーを保存する場合は FALSE を指定します。

`szFileName`

保存するファイル名をフルパスで指定します。

## 戻り値

成功すると 0 以外を返します。失敗すると 0 を返します。

## バージョン

Version 5.00 以上で利用できます。

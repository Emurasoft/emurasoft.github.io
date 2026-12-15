# Editor\_DocSaveFileW

指定する文書を指定するファイルに保存します。ファイル名は、Unicode文字列で指定します。このインライン関数を使うか、または
[EE\_SAVE\_FILEW メッセージ](../message/ee_save_filew) を直接送ることができます。

```cpp
BOOL Editor_DocSaveFileW( HWND hwnd, int iDoc, BOOL bReplace, LPWSTR szFileName );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`iDoc`

対象となるドキュメントの 0 を基底とするインデックスを指定します。-1 を指定すると、現在アクティブなドキュメントを対象とします。

`bReplace`

名前をつけて保存する場合は TRUE を、コピーを保存する場合は FALSE を指定します。

`szFileName`

保存するファイル名をフルパスで指定します。

## 戻り値

成功すると 0 以外を返します。失敗すると 0 を返します。

## バージョン

EmEditor Professional Version 5.00 以上で利用できます。

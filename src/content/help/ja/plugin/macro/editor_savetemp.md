# Editor\_SaveTemp

一時テキストを保存します。このインライン関数を使うか、または [EE\_EDIT\_TEMP](../message/ee_edit_temp) メッセージを直接送ることができます。

```cpp
UINT Editor_SaveTemp( HWND hwnd, UINT nEditID );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nEditID`

保存したい一時テキストの ID を指定します。

## 戻り値

一時テキストが見つかった場合、戻り値はその一時テキストの ID (`nEditID`) です。それ以外の場合は 0 を返します。

## バージョン

Version 9.00 以上で利用できます。

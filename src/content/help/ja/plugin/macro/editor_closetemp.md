# Editor\_CloseTemp

一時テキストを閉じます。このインライン関数を使うか、または [EE\_EDIT\_TEMP](../message/ee_edit_temp) メッセージを直接送ることができます。

```cpp
UINT Editor_CloseTemp( HWND hwnd, UINT nEditID );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nEditID`

閉じたい一時テキストの ID を指定します。

## 戻り値

戻り値は使用しません。

## バージョン

Version 9.00 以上で利用できます。

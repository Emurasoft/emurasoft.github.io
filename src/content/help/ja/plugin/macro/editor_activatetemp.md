# Editor\_ActivateTemp

既存の一時テキストをアクティブにします。このインライン関数を使うか、または [EE\_EDIT\_TEMP](../message/ee_edit_temp) メッセージを直接送ることができます。

```cpp
UINT Editor_ActivateTemp( HWND hwnd, UINT nEditID, const POINT_PTR* pptInitialCaret = NULL );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nEditID`

アクティブ化したい一時テキストの ID を指定します。

`pptInitialCaret`

初期のカーソル位置を指定します。

## 戻り値

一時テキストが見つかると、その ID (`nEditID`) を返します。見つからないと 0 を返します。

## バージョン

Version 9.00 以上で利用できます。

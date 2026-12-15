# Editor\_GetStatusA

ステータス バーに表示されている文字列をANSIで取得します。このインライン関数を使うか、または
[EE\_GET\_STATUSA](../message/ee_get_statusa) メッセージを直接送ることができます。

```cpp
UINT_PTR Editor_GetStatusA( HWND hwnd, LPCSTR szStatus, UINT_PTR nBufSize );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`szStatus`

文字列を取得するバッファーを指定します。NULL を指定すると、文字列を取得するのに必要なバッファーの大きさを知ることができます。

`nBufSize`

文字列を取得するバッファーの大きさを、ヌル文字 ('\\0') を含めて文字単位で指定します。 `szStatus` が NULL の場合は 0
を指定することができます。バッファーのサイズが足りないと、文字列を取得しません。

## 戻り値

文字列を取得するのに必要なバッファーの大きさを、ヌル文字 ('\\0') を含めて文字単位で返されます。

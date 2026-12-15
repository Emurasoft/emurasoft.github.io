# Editor\_GetLineA

指定する行のANSIテキストを取得します。このインライン関数を使うか、または [EE\_GET\_LINEA](../message/ee_get_linea) メッセージを直接送ることができます。

```cpp
UINT_PTR Editor_GetLineA( HWND hwnd, GET_LINE_INFO* pGetLineInfo, LPSTR szString );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pGetLineInfo`

[GET\_LINE\_INFO 構造体](../structure/get_line_info) へのポインターを指定します。

`szString`

テキストを取得するバッファーへのポインターを指定します。

## 戻り値

_pGetLineInfo->cch_ に 0 を指定した場合、バッファーに必要なサイズを文字数単位で返します。 _pGetLineInfo->cch_
が 0 以外の場合は利用されません。

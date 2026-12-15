# Editor\_GetActiveString

アクティブな文字列を取得します。このインライン関数を使うか、または [EE\_GET\_ACTIVE\_STRING](../message/ee_get_active_string) メッセージを直接送ることができます。

```cpp
int Editor_GetActiveString( HWND hwnd, ACTIVE_STRING_INFO* pInfo );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pInfo`

[ACTIVE\_STRING\_INFO](../structure/active_string_info) 構造体へポインターします。

## 戻り値

アクティブな文字列を取得するために必要なバッファーのサイズを、終端のヌル文字を含めて文字単位で返します。

## バージョン

Version 16.9 以上で利用できます。

# EE\_GET\_ACTIVE\_STRING

マウス ポインターの位置にあるアクティブな文字列 (URL やメール アドレスなど) を取得します。アクティブな文字列がない場合、または高速ビュー モードの場合は、空の文字列になります。このメッセージを直接送るか、または [Editor\_GetActiveStringインライン関数](../macro/editor_getactivestring) を使うことができます。

```cpp
EE_GET_ACTIVE_STRING
wParam = (WPARAM) 0;
lParam = (LPARAM) (ACTIVE_STRING_INFO*) pInfo;
```

## パラメーター

`pInfo`

[ACTIVE\_STRING\_INFO 構造体](../structure/active_string_info) へのポインターを指定します。

## 戻り値

アクティブな文字列を終端NULL文字を含めて取得するのに必要なバッファーのサイズを文字単位で返します。

## バージョン

Version 16.9 以上で利用できます。

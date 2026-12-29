# EE\_EXTRACT\_FREQUENT

頻出文字列を抽出して新規文書を作成します。このメッセージを直接送るか、または [Editor\_ExtractFrequent インライン関数](../macro/editor_extractfrequent) を使うことができます。

```cpp
EE_EXTRACT_FREQUENT
wParam = (WPARAM) (EXTRACT_FREQUENT_INFO*) pInfo;
lParam = 0;
```

## パラメーター

`pInfo`

[EXTRACT\_FREQUENT\_INFO 構造体](../structure/extract_frequent_info) へのポインターを指定します。

## 戻り値

エラーが発生すると、負の値を返します。

ウィンドウのタブが有効である必要があります。有効でない場合、この関数は失敗します。

## バージョン

Version 21.9 以上で利用できます。

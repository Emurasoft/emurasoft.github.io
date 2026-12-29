# EE\_GET\_FILTER

現在の文書にかけられているフィルターの文字列と設定を取得します。このメッセージを直接送るか、または
[Editor\_GetFilter インライン関数](../macro/editor_getfilter) を使うことができます。

```cpp
EE_GET_FILTER
wParam = (WPARAM) (FILTER_INFO_EX*) pFilterInfo;
lParam = (LPARAM)(int)iFilter;
```

## パラメーター

`pFilterInfo`

[FILTER\_INFO\_EX 構造体](../structure/filter_info_ex) へのポインターを指定します。`cbSize` フィールドには `sizeof(FILTER_INFO_EX)` を設定する必要があります。

`iFilter`

文字列や設定を取得したいフィルターのインデックスを指定するか、またはフィルターの数を取得するには -1 を指定します。

## 戻り値

iFilter が 0 以上でメッセージが成功すると、戻り値は TRUE になります。iFilter が -1 の場合、戻り値はフィルターの数になります。この数には、フィルターを中止した後も文字列がフィルター ツール バーに残っているフィルターなど、適用されていないフィルターも含まれます。`cbSize` フィールドが正しくない場合、またはフィルター ツール バーが作成されていない場合、戻り値は 0 になります。

## バージョン

Version 16.0 以上で利用できます。

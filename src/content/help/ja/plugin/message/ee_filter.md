# EE\_FILTER

指定する文字列と設定で文書にフィルターをかけます。このメッセージを直接送るか、または
[Editor\_Filter インライン関数](../macro/editor_filter) を使うことができます。

```cpp
EE_FILTER
wParam = (WPARAM) (FILTER_INFO_EX*) pFilterInfo;
lParam = 0;
```

## パラメーター

`pFilterInfo`

[FILTER\_INFO\_EX 構造体](../structure/filter_info_ex) へのポインターを指定します。

## 戻り値

戻り値は、フィルターに一致する行数になります。指定文字列が空で、かつ FLAG\_FIND\_BOOKMARKED\_ONLY、FLAG\_FIND\_UNBOOKMARKED\_ONLY、FLAG\_FIND\_MATCH\_NL、FLAG\_FIND\_WHOLE\_STRING のいずれも指定されていない場合など、フィルターが 1 つも残らない場合、戻り値は -1 になります。正規表現の構文エラーなどのエラーが発生した場合も、戻り値は -1 になります。FLAG\_FIND\_CONTINUE が指定されている場合、戻り値は 0 になります。

## バージョン

Version 14.7 以上で利用できます。

# EE\_MATCH\_REGEX

文字列が指定した正規表現に一致するかどうかを調べます。このメッセージを直接送るか、または [Editor\_MatchRegex インライン関数](../macro/editor_matchregex) を使うことができます。

```cpp
EE_MATCH_REGEX
wParam = 0;
lParam = (LPARAM) (MATCH_REGEX_INFO_EX*) pMatchRegexInfo;
```

## パラメーター

`pMatchRegexInfo`

[MATCH\_REGEX\_INFO\_EX 構造体](../structure/match_regex_info_ex)、または [MATCH\_REGEX\_INFO 構造体](../structure/match_regex_info) へのポインターを指定します。

## 戻り値

文字列全体が指定した正規表現に一致すると TRUE を返します。文字列の一部のみが一致する場合、または一致していないときは FALSE を返します。正規表現の構文に問題がある場合やその他の致命的なエラーの場合は、負の値を返します。

## バージョン

Version 6.00 以上で利用できます。

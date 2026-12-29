# EE\_COMPARE

2個の文書を比較します。このメッセージを直接送るか、または
[Editor\_Compare インライン関数](../macro/editor_compare) を使うことができます。

```cpp
EE_COMPARE
wParam = (WPARAM) (COMPARE_INFO*) pCompareInfo;
lParam = 0;
```

## パラメーター

`pCompareInfo`

[COMPARE\_INFO 構造体](../structure/compare_info) へのポインターを指定します。

## 戻り値

戻り値は次のいずれかの値になることがあります。エラーが発生すると戻り値は負の数になります。

| 値 | 説明 |
| --- | --- |
| E\_DOCUMENT\_1\_NOT\_FOUND | 第1文書が見つかりません。 |
| E\_DOCUMENT\_2\_NOT\_FOUND | 第2文書が見つかりません。 |
| E\_FAIL | 詳細不明のエラー。 |
| E\_NOT\_MDI | タブが有効になっている必要があります。 |
| E\_ABORT | ユーザーによって中止されました。 |
| E\_INVALIDARG | フラグの組み合わせが正しくありません。 |
| S\_OK | 比較がリセットされました (COMPARE\_RESET)。または、文書が比較なしで表示されました (COMPARE\_SYNC\_SCROLL\_ONLY または COMPARE\_SPLIT\_VIEW\_ONLY)。 |
| S\_DIFF | 2個の文書は同じではありません。 |
| E\_DIFF | 2個の文書は同じではありません。COMPARE\_QUICK が指定されていて、行数が異なる場合は、S\_DIFF の代わりにこの負の値が返されます。 |
| S\_MATCHED | 2個の文書は同じです。 |
| S\_MATCHED\_IGNORED | 2個の文書は無視した場所を除き同じです。 |

## バージョン

Version 17.7 以上で利用できます。

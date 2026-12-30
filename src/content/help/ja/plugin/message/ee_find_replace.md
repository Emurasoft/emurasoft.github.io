# EE\_FIND\_REPLACE

文字列を検索または置換します。このメッセージを直接送るか、または [Editor\_FindReplace](../macro/editor_findreplace) または [Editor\_BatchFindReplace](../macro/editor_batchfindreplace) インライン関数を使うことができます。

```cpp
EE_FIND_REPLACE
wParam = (WPARAM) (BATCH_INFO*) pBatchInfo;
lParam = (LPARAM) (FIND_REPLACE_INFO*) pFindReplaceInfo;
```

## パラメーター

`pBatchInfo`

[BATCH\_INFO 構造体](../structure/batch_info) へのポインターを指定します。連続検索を指定しない場合、このパラメーターは NULL にすることができます。

`pFindReplaceInfo`

[FIND\_REPLACE\_INFO 構造体](../structure/find_replace_info) へのポインターを指定します。pBatchInfo が NULL でない場合、このパラメーターは FIND\_REPLACE\_INFO 構造体の配列を指定します。

## 戻り値

文字列が見つかった場合は S\_OK を返します。見つからない場合は S\_FALSE を返します。ただし、FLAG\_REPLACE\_ALL、FLAG\_FIND\_COUNT、FLAG\_FIND\_SELECT\_ALL、FLAG\_FIND\_BOOKMARK、または FLAG\_FIND\_EXTRACT を指定した場合は、文字列が見つからなくても S\_OK を返します。この場合は、一致した数を確認してください。エラーが発生すると、戻り値は負の数になります。負の値には、次の値が含まれます。ユーザーが検索を中止すると、E\_ABORT を返し、致命的なエラーが発生すると E\_FAIL を返します。構造体の `cbSize` フィールドが正しくない場合、または FLAG\_REPLACE\_ALL を指定しないで複数の文字列の置換を指定した場合も、E\_FAIL を返します。指定したフラグを同時に使用できない場合は、E\_INVALIDARG を返します。FLAG\_FIND\_SELECT\_ALL が指定されていて、複数選択が無効になっている場合も、E\_INVALIDARG を返します。FLAG\_FIND\_SEL\_ONLY が指定されていて、何も選択されていない場合は、E\_NO\_SELECTION を返します。高速ビュー モードで置換後の文字列を指定した場合、編集が有効でない限り E\_NOTIMPL を返します。FLAG\_FIND\_INSERT\_COLUMN、FLAG\_FIND\_NUMBER\_RANGE、FLAG\_FIND\_FUZZY、または FLAG\_FIND\_LINK\_FILE を指定した場合も E\_NOTIMPL を返します。

## バージョン

Version 15.7 以上で利用できます。

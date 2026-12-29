# EE\_FIND\_IN\_FILESW

指定するパスの複数のファイルから Unicode 文字列を検索します。検索したファイルの一覧は現在のウィンドウに表示されます。ファイルを保存していない場合は、ファイルを保存するかどうかを選択するメッセージ ボックスが表示されます。このメッセージを直接送るか、または
[Editor\_FindInFiles インライン関数](../macro/editor_findinfiles)、 [Editor\_FindInFilesW インライン関数](../macro/editor_findinfilesw)、または [Editor\_BatchFindInFiles インライン関数](../macro/editor_batchfindinfiles) を使うことができます。

FLAG\_FIND\_OUTPUT、FLAG\_FIND\_OPEN\_DIRECT、または FLAG\_FIND\_OPEN\_FILTER が指定されている場合、現在の文書は変更されません。

```cpp
EE_FIND_IN_FILESW
wParam = 0;
lParam = (LPARAM) (GREP_INFO_EX*) pGrepInfo;
```

または

```cpp
EE_FIND_IN_FILESW
wParam = (WPARAM) (BATCH_GREP_INFO*) pBatchGrepInfo;
lParam = (LPARAM) (FIND_REPLACE_INFO*) pBatchArray;
```

## パラメーター

`pGrepInfo`

連続検索を指定しない場合、このパラメーターは [GREP\_INFO\_EX 構造体](../structure/grep_info_ex) または [GREP\_INFOW 構造体](../structure/grep_infow) へのポインターを指定します。新しいプラグインは [GREP\_INFO\_EX 構造体](../structure/grep_info_ex) を使用してください。

`pBatchGrepInfo`

連続検索を指定する場合、このパラメーターは [BATCH\_GREP\_INFO 構造体](../structure/batch_grep_info) へのポインターを指定します。

`pBatchArray`

連続検索を指定する場合、このパラメーターは [FIND\_REPLACE\_INFO 構造体](../structure/find_replace_info) の配列へのポインターを指定します。

## 戻り値

成功すると TRUE を返します。ユーザーが処理を中止した場合、またはエラーが発生した場合は FALSE を返します。

## バージョン

EmEditor Professional Version 4.02 以上で利用できます。

# EE\_REPLACE\_IN\_FILESW

指定するパスの複数のファイル内の Unicode 文字列を置換します。このメッセージを直接送るか、または
[Editor\_ReplaceInFilesW インライン関数](../macro/editor_replaceinfilesw) または [Editor\_BatchReplaceInFiles インライン関数](../macro/editor_batchreplaceinfiles) を使うことができます。

```cpp
EE_REPLACE_IN_FILESW
wParam = 0;
lParam = (LPARAM) (GREP_INFO_EX*) pGrepInfo;
```

または

```cpp
EE_REPLACE_IN_FILESW
wParam = (WPARAM) (BATCH_GREP_INFO*) pBatchGrepInfo;
lParam = (LPARAM) (FIND_REPLACE_INFO*) pBatchArray;
```

## パラメーター

`pGrepInfo`

連続置換を指定しない場合、このパラメーターは [GREP\_INFO\_EX 構造体](../structure/grep_info_ex) または [GREP\_INFOW 構造体](../structure/grep_infow) へのポインターを指定します。新しいプラグインは [GREP\_INFO\_EX 構造体](../structure/grep_info_ex) を使用してください。

`pBatchGrepInfo`

連続置換を指定する場合、このパラメーターは [BATCH\_GREP\_INFO 構造体](../structure/batch_grep_info) へのポインターを指定します。

`pBatchArray`

連続置換を指定する場合、このパラメーターは [FIND\_REPLACE\_INFO 構造体](../structure/find_replace_info) の配列へのポインターを指定します。

## 戻り値

成功すると TRUE を返します。ユーザーが処理を中止した場合、またはエラーが発生した場合は FALSE を返します。

## バージョン

EmEditor Professional Version 4.02 以上で利用できます。

# Editor\_BatchReplaceInFiles

指定するパスの複数のファイルから複数の文字列を置換します。このメッセージを直接送るか、または
[EE\_REPLACE\_IN\_FILESW メッセージ](../message/ee_replace_in_filesw) を使うことができます。

```cpp
Editor_BatchReplaceInFiles( HWND hwnd, FIND_REPLACE_INFO* pBatchArray, BATCH_GREP_INFO* pGrepInfo );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウハンドルを指定します。

`pBatchArray`

[FIND\_REPLACE\_INFO 構造体](../structure/find_replace_info) の配列へのポインターを指定します。

`pBatchGrepInfo`

[BATCH\_GREP\_INFO 構造体へのポインターを指定します。](../structure/batch_grep_info)

## 戻り値

ユーザーが処理を中止した場合 FALSE を返します。そうでなければ 0 以外の値を返します。

## バージョン

EmEditor Professional v20.0 以上で利用できます。

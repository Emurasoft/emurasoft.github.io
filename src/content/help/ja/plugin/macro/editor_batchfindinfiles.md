# Editor\_BatchFindInFiles

指定するパスの複数のファイルから複数の文字列を検索します。検索したファイルの一覧は現在のウィンドウに表示されます。ファイルを保存していない場合は、ファイルを保存するかどうかを選択するメッセージ ボックスが表示されます。このインライン関数を使うか、または
[EE\_FIND\_IN\_FILESW](../message/ee_find_in_filesw) メッセージを直接送ることができます。

```cpp
BOOL Editor_BatchFindInFiles( HWND hwnd, FIND_REPLACE_INFO* pBatchArray, BATCH_GREP_INFO* pBatchGrepInfo );
```

このインライン関数は、plugin.h をインクルードする前に `EE_STRICT` が定義されている場合のみ利用できます。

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

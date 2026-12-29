# Editor\_FindInFilesW

指定するパスの複数のファイルから Unicode 文字列を検索します。検索したファイルの一覧は現在のウィンドウに表示されます。ファイルを保存していない場合は、ファイルを保存するかどうかを選択するメッセージ ボックスが表示されます。このインライン関数は使用されなくなります。新しいプラグインは、 [Editor\_FindInFiles インライン関数](editor_findinfiles) を使用してください。このインライン関数を使うか、または
[EE\_FIND\_IN\_FILESW メッセージ](../message/ee_find_in_filesw) を直接送ることができます。

FLAG\_FIND\_OUTPUT、FLAG\_FIND\_OPEN\_DIRECT、または FLAG\_FIND\_OPEN\_FILTER が指定されている場合、現在の文書は変更されません。

```cpp
BOOL Editor_FindInFilesW( HWND hwnd, GREP_INFOW* pGrepInfo );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウハンドルを指定します。

`pGrepInfo`

[GREP\_INFOW 構造体](../structure/grep_infow) へのポインターを指定します。

## 戻り値

成功すると TRUE を返します。ユーザーが処理を中止した場合、またはエラーが発生した場合は FALSE を返します。

## バージョン

EmEditor Professional v4.02 以上で利用できます。

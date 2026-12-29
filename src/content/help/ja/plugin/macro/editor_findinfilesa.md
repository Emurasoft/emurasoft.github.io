# Editor\_FindInFilesA

指定するパスの複数のファイルから ANSI 文字列を検索します。検索したファイルの一覧は現在のウィンドウに表示されます。ファイルを保存していない場合は、ファイルを保存するかどうかを選択するメッセージ ボックスが表示されます。このメッセージを直接送るか、または
[EE\_FIND\_IN\_FILESA メッセージ](../message/ee_find_in_filesa) を使うことができます。

```cpp
BOOL Editor_FindInFilesA( HWND hwnd, GREP_INFOA* pGrepInfo );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウハンドルを指定します。

`pGrepInfo`

[GREP\_INFOA 構造体](../structure/grep_infoa) へのポインターを指定します。

## 戻り値

成功すると TRUE を返します。ユーザーが処理を中止した場合、またはエラーが発生した場合は FALSE を返します。

## バージョン

EmEditor Professional v4.02 以上で利用できます。

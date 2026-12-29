# EE\_FIND\_IN\_FILESA

指定するパスの複数のファイルから ANSI 文字列を検索します。検索したファイルの一覧は現在のウィンドウに表示されます。ファイルを保存していない場合は、ファイルを保存するかどうかを選択するメッセージ ボックスが表示されます。このメッセージを直接送るか、または
[Editor\_FindInFilesA インライン関数](../macro/editor_findinfilesa) を使うことができます。

FLAG\_FIND\_OUTPUT、FLAG\_FIND\_OPEN\_DIRECT、または FLAG\_FIND\_OPEN\_FILTER が指定されている場合でも、現在の文書は閉じられます。閉じないようにするには、代わりに [Editor\_FindInFiles インライン関数](../macro/editor_findinfiles) を使用してください。

```cpp
EE_FIND_IN_FILESA
wParam = 0;
lParam = (LPARAM) (GREP_INFOA*) pGrepInfo;
```

## パラメーター

`pGrepInfo`

[GREP\_INFOA 構造体](../structure/grep_infoa) へのポインターを指定します。

## 戻り値

成功すると TRUE を返します。ユーザーが処理を中止した場合、またはエラーが発生した場合は FALSE を返します。

## バージョン

EmEditor Professional Version 4.02 以上で利用できます。

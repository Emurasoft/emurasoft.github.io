# Editor\_InsertFileA

指定するファイルの中身をカーソル位置に挿入します。ファイル名は、ANSI文字列で指定します。このインライン関数を使うか、または
[EE\_INSERT\_FILEA メッセージ](../message/ee_insert_filea) を直接送ることができます。

テキストが選択されている場合は、選択範囲がファイルの中身に置き換えられます。

```cpp
BOOL Editor_InsertFileA( HWND hwnd, LOAD_FILE_INFO_EX* plfi, LPCSTR
szFileName );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`plfi`

[LOAD\_FILE\_INFO\_EX 構造体](../structure/load_file_info) へのポインターを指定します。NULLを指定すると、現在の構成のエンコードでファイルを挿入します。

`szFileName`

読み込むファイル名をフルパスで指定します。存在しないファイル名を指定すると、エラーが発生します。

## 戻り値

ファイルが存在しない場合は 0 を返します。それ以外の場合は、EmEditor がファイルを読み取れなかった場合でも、通常は 0 以外を返します。

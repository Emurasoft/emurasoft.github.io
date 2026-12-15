# EE\_LOAD\_FILEA

文書を指定するファイルから読みこんで表示します。ファイル名は、ANSI文字列で指定します。このメッセージを直接送るか、または
[Editor\_LoadFileA インライン関数](../macro/editor_loadfilea) を使うことができます。

```cpp
EE_LOAD_FILEA
wParam = (WPARAM) (LOAD_FILE_INFO_EX*) pLoadFileInfo;
lParam = (LPARAM) (LPCSTR) szFileName;
```

## パラメーター

`pLoadFileInfo`

[LOAD\_FILE\_INFO\_EX または LOAD\_FILE\_INFO\_EX\_V2 構造体](../structure/load_file_info) へのポインターを指定します。NULLを指定すると、プロパティで設定された既定値で開きます。`cbSize` フィールドは sizeof(LOAD\_FILE\_INFO\_EX) 以上である必要があります。これより小さい場合、ファイルは開かれず、戻り値は 0 になります。

`szFileName`

読み込むファイル名をフルパスで指定します。存在しないファイル名を指定すると、エラーが発生します。

## 戻り値

ファイルが正常に開かれると 0 以外を返します。ファイルを開けない場合は 0 を返します。

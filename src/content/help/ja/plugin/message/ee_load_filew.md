# EE\_LOAD\_FILEW

文書を指定するファイルから読みこんで表示します。ファイル名は、Unicode文字列で指定します。このメッセージを直接送るか、または
[Editor\_LoadFileW インライン関数](../macro/editor_loadfilew) を使うことができます。

```cpp
EE_LOAD_FILEW
wParam = (WPARAM) (LOAD_FILE_INFO_EX*) pLoadFileInfo;
lParam = (LPARAM) (LPCWSTR) szFileName;
```

## パラメーター

`pLoadFileInfo`

[LOAD\_FILE\_INFO\_EX または LOAD\_FILE\_INFO\_EX\_V2 構造体](../structure/load_file_info) へのポインターを指定します。LOAD\_FILE\_INFO\_EX\_V2 では、カーソルの初期位置も指定します。NULL を指定すると、構成の設定が使用され、ファイルはアクティブな文書と置き換わります。`cbSize` フィールドは sizeof(LOAD\_FILE\_INFO\_EX) 以上である必要があります。これより小さい場合、ファイルは開かれず、戻り値は 0 になります。

`szFileName`

読み込むファイル名をフルパスで指定します。ファイルが存在しない場合、EmEditor はその名前で空のファイルを作成します。`pLoadFileInfo` が NULL でない場合は、作成する前にユーザーに確認し、ユーザーがキャンセルすると EE\_LOAD\_FILEW は失敗します。これを避けるには、ファイルが存在するかどうかを先に確認してください。

## 戻り値

ファイルが正常に開かれると 0 以外を返します。ファイルを開けない場合は 0 を返します。

`pLoadFileInfo` が NULL で、ファイルが既に開かれている場合、EmEditor はその文書をアクティブにしますが、戻り値は 0 になります。

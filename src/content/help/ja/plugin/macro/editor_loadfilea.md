# Editor\_LoadFileA

文書を指定するファイルから読みこんで表示します。ファイル名は、ANSI文字列で指定します。このインライン関数を使うか、または
[EE\_LOAD\_FILEA メッセージ](../message/ee_load_filea) を直接送ることができます。

```cpp
BOOL Editor_LoadFileA( HWND hwnd, LOAD_FILE_INFO_EX* plfi, LPCSTR szFileName );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`plfi`

[LOAD\_FILE\_INFO\_EX 構造体](../structure/load_file_info) へのポインターを指定します。NULL を指定すると、構成の設定が使用され、ファイルはアクティブな文書と置き換わります。

`szFileName`

読み込むファイル名をフルパスで指定します。ファイルが存在しない場合、EmEditor はその名前で空のファイルを作成します。`plfi` が NULL でない場合は、作成する前にユーザーに確認し、ユーザーがキャンセルすると Editor\_LoadFileA は失敗します。これを避けるには、ファイルが存在するかどうかを先に確認してください。

## 戻り値

ファイルが正常に開かれると 0 以外を返します。ファイルを開けない場合は 0 を返します。

`plfi` が NULL で、ファイルが既に開かれている場合、EmEditor はその文書をアクティブにしますが、戻り値は 0 になります。

# Editor\_OutputProcess

プログラムを実行し、その出力をアウトプット バーまたは文書にリダイレクトします。または、実行中のプログラムの標準入力にテキストを送ります。このインライン関数を使うか、または [PROCESS\_INFO](../structure/process_info) 構造体と共に [EE\_OUTPUT\_PROCESS](../message/ee_output_process) メッセージを直接送ることができます。

```cpp
BOOL Editor_OutputProcess( HWND hwnd, LPCWSTR pszAppName, LPCWSTR pszCmdLine, LPCWSTR pszDir, UINT nFlags, UINT nCP );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pszAppName`

実行するプログラムを指定します。このパラメーターは NULL にすることができます。

`pszCmdLine`

コマンド ラインを指定します。2 行目以降の行は、プログラムの標準入力に送られます。FLAG\_STDIN が指定されている場合は、実行中のプログラムの標準入力に送るテキストを指定します。

`pszDir`

プログラムのカレント ディレクトリを指定します。このパラメーターは NULL にすることができます。

`nFlags`

次の値の組み合わせを指定します。

| 値 | 説明 |
| --- | --- |
| FLAG\_FOCUS\_OUTPUT | アウトプット バーにキーボード フォーカスを設定します。 |
| FLAG\_CLEAR\_OUTPUT | プログラムを開始する前に、アウトプット バーの中身をクリアします。 |
| FLAG\_INCLUDE\_STDERR | 標準エラー出力も含めます。 |
| FLAG\_INSERT\_VIEW | 出力をアウトプット バーではなく、文書のカーソル位置に挿入します。 |
| FLAG\_KEEP\_DEST\_RETURN\_TYPE | FLAG\_INSERT\_VIEW と共に指定すると、出力の改行を文書の改行の種類に変換します。 |
| FLAG\_STDIN | プログラムを開始しません。既に実行中のプログラムの標準入力に `pszCmdLine` を送ります。 |
| FLAG\_WAIT\_FINISHED | プログラムが終了するまで制御を返しません。FLAG\_INSERT\_VIEW も指定した場合、このフラグは無視されます。 |
| FLAG\_CLOSE\_ON\_EXIT | 関数から戻る時に、アウトプット バーを閉じます。 |
| FLAG\_ADD\_EOF | 標準入力の末尾にファイル終端文字 (0x1A) を追加します。 |

`nCP`

プログラムの入力と出力のコード ページを指定します。0 の場合、システムの ANSI コード ページになります。

## 戻り値

プログラムが開始された場合、0 以外を返します。FLAG\_STDIN が指定されている場合は、実行中のプログラムにテキストが送られた場合に 0 以外を返します。それ以外の場合は 0 を返します。以前に開始したプログラムがまだ実行中で、FLAG\_STDIN が指定されていない場合、EmEditor はまずそのプログラムを終了します。その際、確認のプロンプトが有効であればユーザーに確認し、ユーザーがキャンセルすると 0 を返します。

## 例

次の例では、コマンドを実行し、その出力をアウトプット バーに表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_OutputString( hwndView, NULL, FLAG_OPEN_OUTPUT | FLAG_CLEAR_OUTPUT );
	Editor_OutputProcess( hwndView, NULL, L"cmd.exe /c ver", NULL, FLAG_WAIT_FINISHED | FLAG_INCLUDE_STDERR, GetOEMCP() );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

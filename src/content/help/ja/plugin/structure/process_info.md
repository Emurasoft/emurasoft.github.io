# PROCESS\_INFO

[Editor\_OutputProcess](../macro/editor_outputprocess) インライン関数 ( [EE\_OUTPUT\_PROCESS](../message/ee_output_process) メッセージ) で使用します。

```cpp
typedef struct _PROCESS_INFO {
	size_t cbSize;
	LPCWSTR pszAppName;
	LPCWSTR pszCmdLine;
	LPCWSTR pszDir;
	UINT nFlags;
	UINT nCP;
} PROCESS_INFO;
```

## フィールド

`cbSize`

sizeof( PROCESS\_INFO ) を指定する必要があります。

`pszAppName`

実行するプログラムを指定します。このフィールドは NULL でもかまいません。

`pszCmdLine`

コマンド ラインを指定します。2 行目以降の行は、プログラムの標準入力に送られます。FLAG\_STDIN が指定されている場合、実行中のプログラムの標準入力に送るテキストを指定します。

`pszDir`

プログラムのカレント ディレクトリを指定します。このフィールドは NULL でもかまいません。

`nFlags`

次の値の組み合わせを指定します。

| 値 | 説明 |
| --- | --- |
| FLAG\_FOCUS\_OUTPUT | アウトプット バーにキーボード フォーカスを設定します。 |
| FLAG\_CLEAR\_OUTPUT | プログラムの開始前に、アウトプット バーの内容を消去します。 |
| FLAG\_INCLUDE\_STDERR | 標準エラー出力を含めます。 |
| FLAG\_INSERT\_VIEW | 出力をアウトプット バーの代わりに、文書のカーソル位置に挿入します。 |
| FLAG\_KEEP\_DEST\_RETURN\_TYPE | FLAG\_INSERT\_VIEW と共に指定した場合、出力の改行を文書の改行の種類に変換します。 |
| FLAG\_STDIN | プログラムを開始しません。既に実行中のプログラムの標準入力に `pszCmdLine` を送ります。 |
| FLAG\_WAIT\_FINISHED | プログラムが終了するまで戻りません。FLAG\_INSERT\_VIEW も指定した場合、このフラグは無視されます。 |
| FLAG\_CLOSE\_ON\_EXIT | メッセージから戻る時に、アウトプット バーを閉じます。 |
| FLAG\_ADD\_EOF | 標準入力の最後にファイルの終わりを示す文字 (0x1A) を追加します。 |

`nCP`

プログラムの入力と出力のコード ページを指定します。0 はシステムの ANSI コード ページを意味します。

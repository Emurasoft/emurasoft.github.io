# EE\_OUTPUT\_PROCESS

プログラムを実行してその出力をアウトプット バーまたは文書にリダイレクトするか、実行中のプログラムの標準入力にテキストを送ります。このメッセージを直接送るか、または
[Editor\_OutputProcess インライン関数](../macro/editor_outputprocess) を使うことができます。

```cpp
EE_OUTPUT_PROCESS
wParam = 0;
lParam = (LPARAM) (PROCESS_INFO*) pProcessInfo;
```

## パラメーター

`pProcessInfo`

プログラム、コマンド ライン、カレント ディレクトリ、フラグ、およびコード ページを指定する [PROCESS\_INFO 構造体](../structure/process_info) へのポインターを指定します。`cbSize` フィールドには `sizeof(PROCESS_INFO)` を設定する必要があります。

`pszCmdLine` の最初の行がコマンド ラインになります。2 行目以降は、プログラムの標準入力に送られます。

`nFlags` には、次の値の組み合わせを指定できます。

| 値 | 説明 |
| --- | --- |
| FLAG\_FOCUS\_OUTPUT | アウトプット バーにキーボード フォーカスを設定します。 |
| FLAG\_CLEAR\_OUTPUT | プログラムを開始する前に、アウトプット バーの中身をクリアします。 |
| FLAG\_INCLUDE\_STDERR | 標準エラー出力を含めます。 |
| FLAG\_INSERT\_VIEW | 出力をアウトプット バーではなく、文書のカーソル位置に挿入します。 |
| FLAG\_KEEP\_DEST\_RETURN\_TYPE | FLAG\_INSERT\_VIEW とともに指定すると、出力の改行コードを文書の改行コードに変換します。 |
| FLAG\_STDIN | プログラムを開始しません。既に実行中のプログラムの標準入力に `pszCmdLine` を送ります。 |
| FLAG\_WAIT\_FINISHED | プログラムが終了するまで戻りません。FLAG\_INSERT\_VIEW も指定した場合、このフラグは無視されます。 |
| FLAG\_CLOSE\_ON\_EXIT | メッセージが戻るときにアウトプット バーを閉じます。 |
| FLAG\_ADD\_EOF | 標準入力の最後にファイルの終わりを示す文字 (0x1A) を追加します。 |

`nCP` には、プログラムの入力と出力のコード ページを指定します。0 はシステムの ANSI コード ページを意味します。

## 戻り値

プログラムが開始されると、0 以外を返します。FLAG\_STDIN を指定した場合は、実行中のプログラムにテキストが送られると 0 以外を返します。それ以外の場合は 0 を返します。以前に開始したプログラムがまだ実行中で、FLAG\_STDIN が指定されていない場合、EmEditor は、確認メッセージが有効なら確認したうえで、先にそのプログラムを終了します。ユーザーがキャンセルした場合は 0 を返します。

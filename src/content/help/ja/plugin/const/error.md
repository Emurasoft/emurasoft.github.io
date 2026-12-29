# エラー コード

多くの関数は、HRESULT 値を返します。負の値はエラーを表します。調べるには、`SUCCEEDED( hr )` マクロと `FAILED( hr )` マクロを使用してください。E\_FAIL、E\_INVALIDARG、E\_ABORT など、Windows の一般的な値のほかに、次の値が `plugin.h` で定義されています。ほとんどの値について、EmEditor が表示するメッセージを示しています。 {{win}}

| 定数 | 値 | 説明 |
| --- | --- | --- |
| E\_DOCUMENT\_1\_NOT\_FOUND | 0xa0000001 | 第1文書が開かれていません。 |
| E\_DOCUMENT\_2\_NOT\_FOUND | 0xa0000002 | 第2文書が開かれていません。 |
| E\_COLUMN\_1\_NOT\_FOUND | 0xa0000003 | 1列目が見つかりません。 |
| E\_COLUMN\_2\_NOT\_FOUND | 0xa0000004 | 2列目が見つかりません。 |
| E\_SELECT\_SYNTAX | 0xa0000005 | 列を選択する文字列 (`pszSelect`) の中に構文エラーがあります。 |
| E\_SELECT\_DOCUMENT\_NOT\_FOUND | 0xa0000006 | 列を選択する文字列 (`pszSelect`) の中に指定した文書が見つかりません。 |
| E\_SELECT\_COLUMN\_NOT\_FOUND | 0xa0000007 | 列を選択する文字列 (`pszSelect`) の中に指定した列が見つかりません。 |
| E\_DIFFERENT\_CSV\_MODE | 0xa0000008 | 2個の文書のCSVモードが異なります。 |
| E\_NOT\_MDI | 0xa0000009 | タブを有効にするか、またはこのツールには異なる出力を選択する必要があります。 |
| E\_WRITE\_TEMP\_FILE | 0xa000000a | 一時ファイル書き込みエラー。 |
| E\_BASE64\_LENGTH | 0xa000000b | 入力文字列の長さは 4 の倍数である必要があります。 |
| E\_BASE64\_BINARY | 0xa000000c | エンコードされたテキストには NULL 文字が含まれています。バイナリ ファイルとして保存します。 |
| E\_ABORT\_NEED\_UNDO | 0xa0000010 | 操作がキャンセルされました。既に行われた変更は元に戻す必要があります。 |
| E\_CANNOT\_FIND\_PLUGIN | 0xa0000011 | プラグインが見つかりません。 |
| E\_NO\_SELECTION | 0xa0000012 | 選択範囲のみを操作するには、選択範囲を指定してください。 |
| E\_CELL\_INCLUDES\_DELIMITER | 0xa0000013 | 文書のセル内に区切り文字が見つかりました。 |
| E\_INCONSISTENT\_NUM\_OF\_CELLS | 0xa0000014 | 挿入するセルの数は、文書の既存の行数より多くなっています。 |
| E\_FILTER\_NOT\_SUPPORTED | 0xa0000018 | このコマンドではフィルターを設定した文書はサポートされていません。 |
| E\_SEL\_CONTAINS\_READONLY | 0xa0000019 | 選択には書き換え禁止のヘディングが含まれているか、部分編集モードが設定されています。 |
| E\_EMPTY\_MULTI\_SEL | 0xa0000020 | 複数選択はすべて空です。 |
| E\_FAILED\_TO\_OPEN | 0xa0000021 | オープンに失敗しました。 |
| E\_MULTI\_BYTE\_TO\_WIDE\_CHAR | 0xa0000022 | 文字列を UTF-16 文字列に変換中にエラーが発生しました。 |
| E\_WIDE\_CHAR\_TO\_MULTI\_BYTE | 0xa0000023 | UTF-16 文字列を文字列に変換中にエラーが発生しました。 |
| E\_FAILED\_TO\_MAP\_VIEW | 0xa0000024 | MapViewOfFile 関数がエラーを返しました。 |
| E\_GREP\_LARGER\_THAN\_2G | 0xa0000025 | ファイルから置換で許される 2 GB の最大サイズを超えました。\[変更ファイルを開いたままにする\] オプションをお試しください。 |
| E\_BACKUP\_COPY | 0xa0000026 | バックアップ コピーの作成に失敗しました。 |
| E\_TOO\_MANY\_FILES | 0xa0000030 | ファイルが多すぎます。 |
| E\_INSERT\_COLUMN\_REQUIREMENT | 0xa0000038 | 抽出して新しい列を挿入するには、CSV 文書がアクティブで、列が選択されている必要があります。正規表現または数値範囲を使用しない場合、置換後の文字列は空である必要があります。 |
| E\_WRONG\_NUM\_FORMAT | 0xa0000039 | 数値/IPアドレス範囲の不正なフォーマットが検出されました。 |
| E\_REGEX\_UNKNOWN | 0xa0000040 | 正規表現エンジンで未知のエラーが発生しました。 |
| E\_NOT\_SUPPORTED\_SEARCH | 0xa0000041 | この操作はあいまい一致や改行を含む検索文字列をサポートしていません。 |
| E\_NOT\_KEEP\_OPEN | 0xa0000042 | 継続するには、\[変更ファイルを開いたままにする\] オプションを設定してください。 |
| E\_EMPTY\_FIND | 0xa0000043 | 検索する文字列が空です。 |
| E\_INCONSISTENT\_COLUMNS | 0xa0000044 | 一致しない列数を検出しました。 |
| E\_V8\_CASE\_INSENSITIVE | 0xa0000045 | V8 JavaScript はすべてのプロパティとメソッドの大文字と小文字を区別しますが、マクロの一部が不正に記述されています (部分的にチェックしました)。マクロ全体を大文字と小文字を区別して書き直してください。 |
| E\_V8\_NESTING\_ERROR | 0xa0000046 | V8 の入れ子の問題が発生しました。 |
| E\_UNFIT\_STRING\_FOUND | 0xa0000047 | 列の幅を超える文字列が存在します。 |
| E\_EMBEDDED\_NEWLINES | 0xa0000048 | 埋め込み改行コードを検出しました。 |
| E\_NULL\_FOUND | 0xa0000050 | ファイルに Null 文字 (00H) が含まれています。 |
| E\_AI\_DISALLOWED | 0xa0000051 | AI マクロを含め「fetch」関数の使用は管理者により禁止されているか、または ChatAI プラグインがインストールされていません。 |
| S\_MATCHED | 0x20000001 | 2 つの文書は同一です。 |
| S\_MATCHED\_IGNORED | 0x20000002 | 設定で無視される相違点を除き、2 つの文書は同一です。 |
| S\_DIFF | 0x20000003 | 2 つの文書は異なります。 |
| S\_BINARY\_FILE | 0x20000004 | このファイルはバイナリ ファイルのためスキップしました。 |
| S\_SKIPPED\_IGNORED | 0x20000005 | このファイルは指定した文字列に一致するファイルまたはフォルダー名のためスキップしました。 |

## 関連項目

- [プラグインが動作しない場合は (チュートリアル)](../tutorial/troubleshoot)
- [Editor\_Join](../macro/editor_join)

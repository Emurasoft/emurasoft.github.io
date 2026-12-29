# BATCH\_GREP\_INFO

[Editor\_BatchFindInFiles インライン関数](../macro/editor_batchfindinfiles)、 [Editor\_BatchReplaceInFiles インライン関数](../macro/editor_batchreplaceinfiles) ( [EE\_FIND\_IN\_FILESW メッセージ](../message/ee_find_in_filesw)、 [EE\_REPLACE\_IN\_FILESW メッセージ](../message/ee_replace_in_filesw)) で使用します。

```cpp
typedef struct _BATCH_GREP_INFO {
	UINT cbSize; // sizeof( BATCH_GREP_INFO )
	UINT nBatchCount;
	UINT64 nBatchFlags;
	UINT64 nTotalCount;
	LPCWSTR pszPath;
	LPCWSTR pszBackupPath;
	LPCWSTR pszFilesToIgnore;
	UINT nCP;
	UINT nLimit;
	HRESULT hr;
} BATCH_GREP_INFO;
```

## フィールド

`cbSize`

sizeof(BATCH\_GREP\_INFO) を指定します。

`nBatchCount`

`lParam` に指定されている FIND\_REPLACE\_INFO 構造体の数を指定します。

`nBatchFlags`

次の値の組み合わせを指定します。

| 値 | 説明 |
| --- | --- |
| FLAG\_FIND\_COUNT\_FREQUENCY | 結果より頻出文字列の表を作成します。FLAG\_FIND\_LINE\_ONLY または FLAG\_FIND\_MATCHED\_ONLY のいずれかと組み合わせて使用します。FLAG\_FIND\_OUTPUT、FLAG\_FIND\_OPEN\_DIRECT、または FLAG\_FIND\_OPEN\_FILTER と組み合わせた場合は無視されます。 |
| FLAG\_FIND\_IGNORE\_BINARY | バイナリ ファイルを無視します。 |
| FLAG\_FIND\_IGNORE\_FILES | pszFilesToIgnore で指定する名前のファイルまたはフォルダーを無視します。 |
| FLAG\_FIND\_RECURSIVE | サブフォルダーも検索します。 |
| FLAG\_FIND\_REGEX\_BOOST | 正規表現エンジンとして Boost.Regex を使用します。 |
| FLAG\_FIND\_REGEX\_ONIGMO | 正規表現エンジンとして Onigmo を使用し、Ruby 構文を使用します。 |
| FLAG\_FIND\_REGEX\_ONIGMO\_PERL | 正規表現エンジンとして Onigmo を使用し、Perl 構文を使用します。Version 24.4 以上で利用できます。 |
| FLAG\_FIND\_OPEN\_DIRECT | ファイルから検索の結果を一覧としては表示せずに、検索文字列を含むファイルを直接開きます。FLAG\_FIND\_OPEN\_FILTER または FLAG\_FIND\_OUTPUT と組み合わせて指定できません。 |
| FLAG\_FIND\_OPEN\_FILTER | ファイルから検索の結果を一覧としては表示せずに、検索文字列を含むファイルを直接開き、さらにフィルターに検索文字列を設定します。FLAG\_FIND\_OPEN\_DIRECT または FLAG\_FIND\_OUTPUT と組み合わせて指定できません。 |
| FLAG\_FIND\_OUTPUT | ファイルから検索の結果を一覧としてアウトプット バーに表示します。FLAG\_FIND\_OPEN\_DIRECT または FLAG\_FIND\_OPEN\_FILTER と組み合わせて指定できません。 |
| FLAG\_FIND\_OUTPUT\_ENCODING | ファイル名にエンコード名を追加します。 |
| FLAG\_FIND\_MULTI | ファイルから一括検索/置換を実行します。これが指定されていないと、ファイルから連続検索/置換を実行します。置換の場合、このフラグは FLAG\_REPLACE\_KEEP\_OPEN と組み合わせて指定する必要があり、ウィンドウのタブが有効である必要があります。Version 21.7 以上で利用できます。 |
| FLAG\_FIND\_SEPARATE\_CRLF | CRとLFを区別して扱います。 |
| FLAG\_FIND\_SHOW\_IGNORED | 無視したファイルを結果に表示します。 |
| FLAG\_REPLACE\_BACKUP | ファイルから置換の場合、バックアップを保存します。FLAG\_REPLACE\_KEEP\_OPEN と組み合わせて指定できません。 |
| FLAG\_REPLACE\_KEEP\_OPEN | ファイルから置換の場合、変更したファイルを開いたままにします。FLAG\_REPLACE\_BACKUP と組み合わせて指定できません。 |

さらに、次の値のどれか1つを指定することができます。

| 値 | 説明 |
| --- | --- |
| FLAG\_FIND\_FILE\_AND\_MATCHED | ファイル名と一致した文字列が結果として表示されます。Version 20.4 以上で利用できます。 |
| FLAG\_FIND\_FILE\_LINE\_AND\_MATCHED | ファイル名、行番号、一致した文字列が結果として表示されます。Version 20.4 以上で利用できます。 |
| FLAG\_FIND\_FILENAMES\_ONLY | 見つかったファイルのファイル名だけを結果として表示し、検索した文字列を含む行の内容は表示しません。 |
| FLAG\_FIND\_LINE\_ONLY | 検索した文字列を含む行の内容だけが結果として表示されます。 |
| FLAG\_FIND\_MATCHED\_ONLY | 一致した文字列のみが結果として表示されます。 |
| FLAG\_FIND\_TRUNCATE | ファイル名、行番号、一致した行が結果として表示されます。長い行は切り詰められます。Version 25.4 以上で利用できます。 |

`nTotalCount`

このフィールドには検索したすべてのファイル内で一致した文字列の合計数が返されます。ファイルから置換でない場合は、戻り値は検索したすべてのファイル内で一致した文字列を含む行数の合計になります。エラーが発生した場合、このフィールドは変更されません。

`pszPath`

検索するパスを指定します。ここには、\* または ? のワイルド カードを含めて指定することができます。

`pszBackupPath`

ファイルから置換の場合で、 `nBatchFlags` に FLAG\_REPLACE\_BACKUP を指定した場合、バックアップ先フォルダーを指定します。

`pszFilesToIgnore`

`nBatchFlags` に FLAG\_FIND\_IGNORE\_FILES
を指定した場合、無視するファイルまたはフォルダーの名前を指定します。ここには、\* または ? のワイルド
カードを含めて指定することができます。複数のファイルを指定する場合は、; で区切ります。

`nCP`

開く時に指定するCODEPAGE\_ で始まるコードページを指定します。0 を指定すると、各ファイルの構成に指定されているエンコードが使用されます。

| 値 | 説明 |
| --- | --- |
| CODEPAGE\_ANSI | 標準ANSI |
| CODEPAGE\_UNICODE | Unicode little endian |
| CODEPAGE\_UNICODE\_BIGENDIAN | Unicode big endian |
| CODEPAGE\_UTF8 | UTF-8 |
| CODEPAGE\_UTF7 | UTF-7 |
| CODEPAGE\_932 | 日本語 Shift JIS |
| CODEPAGE\_JIS | 日本語 JIS |
| CODEPAGE\_EUC | 日本語 EUC |
| CODEPAGE\_AUTO\_SJIS\_JIS | 日本語 Shift JIS と JIS から自動検出 |
| CODEPAGE\_AUTO\_SJIS\_JIS\_EUC | 日本語 Shift JIS、JIS、EUC から自動検出 |
| その他 | システムで利用できるコードページが使えます |
| CODEPAGE\_DETECT\_UNICODE | Unicodeを検出します。他の値と組み合わせて使用します。 |
| CODEPAGE\_DETECT\_UTF8 | UTF-8を検出します。他の値と組み合わせて使用します。 |
| CODEPAGE\_DETECT\_CHARSET | HTML/XMLのCharsetを検出します。他の値と組み合わせて使用します。 |
| CODEPAGE\_DETECT\_ALL | すべてのコードページを検出します。他の値と組み合わせて使用します。 |

`nLimit`

一致の数がこの数字に到達すると、EmEditor はファイルの検索を終了します。0 を指定するか省略すると、EmEditor はファイルの検索を終了しません。

`hr`

このフィールドには結果の値が格納され、負の値はエラーを示します。エラー値には、以下の値を含みます。

| 値 | 説明 |
| --- | --- |
| E\_WRONG\_NUM\_FORMAT | 数値/IPアドレス範囲の不正なフォーマットが検出されました。 |
| E\_REGEX\_UNKNOWN | 正規表現エンジンで未知のエラーが発生しました。 |
| E\_ABORT | ユーザーによって検索が中止されました。 |
| E\_INVALIDARG | バックアップ フォルダーを使用できません。 |

## バージョン

EmEditor Professional Version 20.0 以上で利用できます。ただし、`hr` フィールドは Version 20.6 で追加されました。

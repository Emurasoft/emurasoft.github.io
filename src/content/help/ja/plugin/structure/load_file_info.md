# LOAD\_FILE\_INFO\_EX

[Editor\_LoadFileA](../macro/editor_loadfilea),
[Editor\_LoadFileW](../macro/editor_loadfilew),
[Editor\_InsertFileA](../macro/editor_insertfilea),
[Editor\_InsertFileW](../macro/editor_insertfilew) インライン関数 ( [EE\_LOAD\_FILEA](../message/ee_load_filea),
[EE\_LOAD\_FILEW](../message/ee_load_filew),
[EE\_INSERT\_FILEA](../message/ee_insert_filea),
[EE\_INSERT\_FILEW](../message/ee_insert_filew) メッセージ) で使用します。

```cpp
typedef struct _LOAD_FILE_INFO_EX {
	size_t cbSize;
	UINT nCP;
	BOOL bDetectUnicode;
	BOOL bDetectAll;
	BOOL bDetectCharset;
	BOOL bDetectUTF8;
	UINT nFlags;
} LOAD_FILE_INFO_EX;
```

[EE\_LOAD\_FILEA](../message/ee_load_filea) と [EE\_LOAD\_FILEW](../message/ee_load_filew) メッセージは、カーソルの初期位置を追加した LOAD\_FILE\_INFO\_EX\_V2 構造体も受け付けます。

```cpp
typedef struct _LOAD_FILE_INFO_EX_V2 {
	size_t cbSize;
	UINT nCP;
	BOOL bDetectUnicode;
	BOOL bDetectAll;
	BOOL bDetectCharset;
	BOOL bDetectUTF8;
	UINT nFlags;
	INT_PTR xCursor;
	INT_PTR yCursor;
} LOAD_FILE_INFO_EX_V2;
```

## フィールド

`cbSize`

sizeof(LOAD\_FILE\_INFO\_EX) を指定します。 `xCursor` と `yCursor` フィールドを使用する場合は、sizeof(LOAD\_FILE\_INFO\_EX\_V2) を指定します。

`nCP`

開く時に指定するCODEPAGE\_ で始まるコードページを指定します。

| 定数 | 説明 |
| --- | --- |
| CODEPAGE\_CONFIG | 開かれるファイルに関連付けられている構成に指定されているファイル エンコードを使用します。 |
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

`bDetectUnicode`

TRUEなら、Unicodeを検出します。

`bDetectAll`

TRUEなら、すべてのコードページを検出します。

`bDetectCharset`

TRUEなら、HTML/XMLのCharsetを検出します。

`bDetectUTF8`

TRUEなら、UTF-8を検出します。

`nFlags`

次の値の組み合わせで指定します。

| 定数 | 説明 |
| --- | --- |
| LFI\_ALLOW\_ASYNC\_OPEN | ファイルを非同期で開くことを許可します。 |
| LFI\_ALLOW\_NEW\_WINDOW | ファイルを新しいタブまたはウィンドウで開きます。このフラグがない場合、ファイルはアクティブな文書と置き換わり、その文書が変更されている場合は、保存するかどうかをユーザーに確認します。 |
| LFI\_USE\_DISK\_MODE | ファイルを開く際、ディスク モードを使用します。Version 17.8 以上で利用できます。Version 22.5 以前の `plugin.h` での名前は LFI\_USE\_TEMP\_FILE です。 |
| LFI\_DONT\_USE\_DISK\_MODE | ファイルを開く際、ディスク モードを使用しません。LFI\_USE\_DISK\_MODE も LFI\_DONT\_USE\_DISK\_MODE も指定されていない場合、EmEditor は開こうとするファイルのサイズによって自動的にディスク モードを使用するかどうかを選択します。Version 17.8 以上で利用できます。Version 22.5 以前の `plugin.h` での名前は LFI\_DONT\_USE\_TEMP\_FILE です。 |
| LFI\_DONT\_ADD\_RECENT | 最近使ったファイルにファイル パスを追加しません。Version 21.7 以上で利用できます。 |

`xCursor`

LOAD\_FILE\_INFO\_EX\_V2 のみ。ファイルを開いた後にカーソルを置く列を、論理座標で 0 から始まる値で指定します。既定のカーソル位置のままにするには、 `xCursor` と `yCursor` の両方に INT\_MIN を指定します。

`yCursor`

LOAD\_FILE\_INFO\_EX\_V2 のみ。ファイルを開いた後にカーソルを置く行を、論理座標で 0 から始まる値で指定します。

# LOAD\_FILE\_INFO\_EX

用於 [Editor\_LoadFileA](../macro/editor_loadfilea)
和 [Editor\_LoadFileW](../macro/editor_loadfilew)
內嵌函式 ( [EE\_LOAD\_FILEA](../message/ee_load_filea) 和
[EE\_LOAD\_FILEW](../message/ee_load_filew) 訊息)，以及 [Editor\_InsertFileA](../macro/editor_insertfilea)
和 [Editor\_InsertFileW](../macro/editor_insertfilew)
內嵌函式 ( [EE\_INSERT\_FILEA](../message/ee_insert_filea) 和
[EE\_INSERT\_FILEW](../message/ee_insert_filew) 訊息) 中。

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

[EE\_LOAD\_FILEA](../message/ee_load_filea) 和 [EE\_LOAD\_FILEW](../message/ee_load_filew) 訊息也接受 LOAD\_FILE\_INFO\_EX\_V2 結構，它增加了初始的游標位置。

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

## 欄位

`cbSize`

必須是 sizeof(LOAD\_FILE\_INFO\_EX)，或者要使用 `xCursor` 和 `yCursor` 欄位時，是 sizeof(LOAD\_FILE\_INFO\_EX\_V2)。

`nCP`

按檔案被開啟的方式指定一個字碼頁。

| 值 | 含義 |
| --- | --- |
| CODEPAGE\_CONFIG | 使用與開啟的檔案相關聯的組態中指定的檔案編碼。 |
| CODEPAGE\_ANSI | 標準 ANSI |
| CODEPAGE\_UNICODE | Unicode little endian |
| CODEPAGE\_UNICODE\_BIGENDIAN | Unicode big endian |
| CODEPAGE\_UTF8 | UTF-8 |
| CODEPAGE\_UTF7 | UTF-7 |
| CODEPAGE\_932 | 日文 Shift JIS |
| CODEPAGE\_JIS | 日文 JIS |
| CODEPAGE\_EUC | 日文 EUC |
| CODEPAGE\_AUTO\_SJIS\_JIS | 偵測日文 Shift JIS 和 JIS。 |
| CODEPAGE\_AUTO\_SJIS\_JIS\_EUC | 偵測日文 Shift JIS、JIS 和 EUC。 |
| 其他 | 系統上可用的任何字碼頁。 |

`bDetectUnicode`

如果 TRUE，Unicode 會被偵測。

`bDetectAll`

如果 TRUE，所有字碼頁會被偵測。

`bDetectCharset`

如果 TRUE，HTML/XML Charset 會被偵測。

`bDetectUTF8`

如果 TRUE，UTF-8 會被偵測。

`nFlags`

從如下值中指定一個組合。

| 值 | 含義 |
| --- | --- |
| LFI\_ALLOW\_ASYNC\_OPEN | 允許以非同步方式開啟檔案。 |
| LFI\_ALLOW\_NEW\_WINDOW | 在新的索引標籤或視窗中開啟檔案。如果沒有指定此旗標，該檔案會取代使用中的文件，而且如果這個文件已修改，EmEditor 會詢問使用者是否儲存。 |
| LFI\_USE\_DISK\_MODE | 開啟檔案時使用磁碟式模式。支援 17.8 或之後的版本。在 22.5 及更早版本的 `plugin.h` 中，名稱為 LFI\_USE\_TEMP\_FILE。 |
| LFI\_DONT\_USE\_DISK\_MODE | 開啟檔案時不使用磁碟式模式。如果既沒有指定 LFI\_USE\_DISK\_MODE 也沒有指定 LFI\_DONT\_USE\_DISK\_MODE，EmEditor 會根據將要開啟的檔案大小自動選擇是否使用磁碟式模式。支援 17.8 或之後的版本。在 22.5 及更早版本的 `plugin.h` 中，名稱為 LFI\_DONT\_USE\_TEMP\_FILE。 |
| LFI\_DONT\_ADD\_RECENT | 不將檔案路徑新增到最近的檔案清單中。支援 21.7 或之後的版本。 |

`xCursor`

僅限 LOAD\_FILE\_INFO\_EX\_V2。以邏輯座標指定開啟檔案後放置游標的欄 (從 0 開始)。如果 `xCursor` 和 `yCursor` 都指定 INT\_MIN，則保持預設的游標位置。

`yCursor`

僅限 LOAD\_FILE\_INFO\_EX\_V2。以邏輯座標指定開啟檔案後放置游標的行 (從 0 開始)。

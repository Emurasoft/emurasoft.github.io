# 錯誤代碼

許多函式會傳回 HRESULT 值。負值表示錯誤。請使用 `SUCCEEDED( hr )` 和 `FAILED( hr )` 巨集來檢查。除了 E\_FAIL、E\_INVALIDARG 和 E\_ABORT 等一般的 Windows 值之外，`plugin.h` 還定義了下列值。對於其中大多數的值，表格會列出 EmEditor 所顯示的訊息。 {{win}}

| 常數 | 值 | 意義 |
| --- | --- | --- |
| E\_DOCUMENT\_1\_NOT\_FOUND | 0xa0000001 | 第一個文件未開啟。 |
| E\_DOCUMENT\_2\_NOT\_FOUND | 0xa0000002 | 第二個文件未開啟。 |
| E\_COLUMN\_1\_NOT\_FOUND | 0xa0000003 | 找不到第一欄。 |
| E\_COLUMN\_2\_NOT\_FOUND | 0xa0000004 | 找不到第二欄。 |
| E\_SELECT\_SYNTAX | 0xa0000005 | Select 字串中有語法錯誤。 |
| E\_SELECT\_DOCUMENT\_NOT\_FOUND | 0xa0000006 | 在 Select 字串中找不到指定的文件。 |
| E\_SELECT\_COLUMN\_NOT\_FOUND | 0xa0000007 | 在 Select 字串中找不到指定的欄。 |
| E\_DIFFERENT\_CSV\_MODE | 0xa0000008 | 兩個文件的 CSV 模式不同。 |
| E\_NOT\_MDI | 0xa0000009 | 必須啟用索引標籤或為該工具指定其他輸出方式。 |
| E\_WRITE\_TEMP\_FILE | 0xa000000a | 寫入暫存檔案時發生錯誤。 |
| E\_BASE64\_LENGTH | 0xa000000b | 輸入字串長度必須是 4 的倍數。 |
| E\_BASE64\_BINARY | 0xa000000c | 編碼文字包含一個 NULL 字元。它會被儲存為一個二進位檔案。 |
| E\_ABORT\_NEED\_UNDO | 0xa0000010 | 操作已取消，應復原已進行的變更。 |
| E\_CANNOT\_FIND\_PLUGIN | 0xa0000011 | 找不到外掛程式。 |
| E\_NO\_SELECTION | 0xa0000012 | 若要對選取範圍進行操作，請先選取一些文字。 |
| E\_CELL\_INCLUDES\_DELIMITER | 0xa0000013 | 在文件中的儲存格內找到一個分隔符號。 |
| E\_INCONSISTENT\_NUM\_OF\_CELLS | 0xa0000014 | 要插入的儲存格數量大於文件中現有行數。 |
| E\_FILTER\_NOT\_SUPPORTED | 0xa0000018 | 此命令不支援被篩選的文件。 |
| E\_SEL\_CONTAINS\_READONLY | 0xa0000019 | 選取內容包含唯讀標題，或已啟用僅編輯選定區域模式。 |
| E\_EMPTY\_MULTI\_SEL | 0xa0000020 | 所有多重選取都是空的。 |
| E\_FAILED\_TO\_OPEN | 0xa0000021 | 無法開啟。 |
| E\_MULTI\_BYTE\_TO\_WIDE\_CHAR | 0xa0000022 | 將字元字串轉換為 UTF-16 字串時出錯。 |
| E\_WIDE\_CHAR\_TO\_MULTI\_BYTE | 0xa0000023 | 將 UTF-16 字串轉換為字元字串時出錯。 |
| E\_FAILED\_TO\_MAP\_VIEW | 0xa0000024 | MapViewOfFile 函式傳回錯誤。 |
| E\_GREP\_LARGER\_THAN\_2G | 0xa0000025 | 超出允許多檔取代的最大大小 2 GB。請嘗試「保持修改的檔案開啟」選項。 |
| E\_BACKUP\_COPY | 0xa0000026 | 無法建立備份複本。 |
| E\_TOO\_MANY\_FILES | 0xa0000030 | 檔案太多。 |
| E\_INSERT\_COLUMN\_REQUIREMENT | 0xa0000038 | 要擷取並插入新欄，必須有作用中的 CSV 文件，並選取一個或多個欄。除非使用規則運算式或數字範圍，否則「取代為」字串必須為空白。 |
| E\_WRONG\_NUM\_FORMAT | 0xa0000039 | 偵測到數字/IP 位址範圍的格式不正確。 |
| E\_REGEX\_UNKNOWN | 0xa0000040 | 規則運算式引擎發生未知錯誤。 |
| E\_NOT\_SUPPORTED\_SEARCH | 0xa0000041 | 此操作不支援包括換行字元的搜尋字串或模糊比對。 |
| E\_NOT\_KEEP\_OPEN | 0xa0000042 | 請啟用「保持修改過的檔案開啟」選項以繼續。 |
| E\_EMPTY\_FIND | 0xa0000043 | 要尋找的字串為空白。 |
| E\_INCONSISTENT\_COLUMNS | 0xa0000044 | 偵測到欄的數量不一致。 |
| E\_V8\_CASE\_INSENSITIVE | 0xa0000045 | V8 JavaScript 的所有屬性和方法都區分大小寫，但此巨集有一部分的大小寫寫法不正確（已檢查部分內容）。請以正確的大小寫重新編寫整個巨集。 |
| E\_V8\_NESTING\_ERROR | 0xa0000046 | 發生 V8 巢狀錯誤。 |
| E\_UNFIT\_STRING\_FOUND | 0xa0000047 | 有些字串超出了欄寬。 |
| E\_EMBEDDED\_NEWLINES | 0xa0000048 | 偵測到內嵌換行字元。 |
| E\_NULL\_FOUND | 0xa0000050 | 檔案中包含空字元(00H)。 |
| E\_AI\_DISALLOWED | 0xa0000051 | 管理員不允許使用 "fetch" 功能，包括 AI 巨集；或者沒有安裝 ChatAI 外掛程式。 |
| S\_MATCHED | 0x20000001 | 兩個文件相同。 |
| S\_MATCHED\_IGNORED | 0x20000002 | 除了設定所忽略的差異之外，兩個文件相同。 |
| S\_DIFF | 0x20000003 | 兩個文件不同。 |
| S\_BINARY\_FILE | 0x20000004 | 已略過此檔案，因為它是一個二進位檔案。 |
| S\_SKIPPED\_IGNORED | 0x20000005 | 已略過此檔案，因為檔名或資料夾名稱與指定的字串相符。 |

## 另請參閱

- [如果外掛程式無法運作 (教學)](../tutorial/troubleshoot)
- [Editor\_Join](../macro/editor_join)

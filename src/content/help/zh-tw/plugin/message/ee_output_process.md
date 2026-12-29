# EE\_OUTPUT\_PROCESS

執行程式並將其輸出重新導向到輸出列或文件，或傳送文字到執行中程式的標準輸入。您能明確地傳送該訊息或用 [Editor\_OutputProcess](../macro/editor_outputprocess) 內嵌函式。

```cpp
EE_OUTPUT_PROCESS
wParam = 0;
lParam = (LPARAM) (PROCESS_INFO*) pProcessInfo;
```

## 參數

`pProcessInfo`

指標指向 [PROCESS\_INFO](../structure/process_info) 結構，該結構指定程式、命令列、目前目錄、旗標和字碼頁。`cbSize` 成員必須設定為 `sizeof(PROCESS_INFO)`。

`pszCmdLine` 的第一行是命令列。第一行之後的各行會被傳送到程式的標準輸入。

`nFlags` 可以是下列值的組合。

| 值 | 含義 |
| --- | --- |
| FLAG\_FOCUS\_OUTPUT | 把鍵盤焦點設定到輸出列上。 |
| FLAG\_CLEAR\_OUTPUT | 在程式啟動前清除輸出列中的內容。 |
| FLAG\_INCLUDE\_STDERR | 包含標準錯誤輸出。 |
| FLAG\_INSERT\_VIEW | 將輸出插入到文件中的游標位置，而不是輸出列。 |
| FLAG\_KEEP\_DEST\_RETURN\_TYPE | 與 FLAG\_INSERT\_VIEW 一起使用時，將輸出的換行轉換為文件的換行類型。 |
| FLAG\_STDIN | 不啟動程式。將 `pszCmdLine` 傳送到已經在執行的程式的標準輸入。 |
| FLAG\_WAIT\_FINISHED | 程式結束之前不返回。如果同時指定 FLAG\_INSERT\_VIEW，則忽略此旗標。 |
| FLAG\_CLOSE\_ON\_EXIT | 訊息返回時關閉輸出列。 |
| FLAG\_ADD\_EOF | 在標準輸入的末尾新增檔案結束字元 (0x1A)。 |

`nCP` 指定程式輸入和輸出的字碼頁。0 表示系統的 ANSI 字碼頁。

## 返回值

如果程式已啟動，返回值不是零。使用 FLAG\_STDIN 時，如果文字已傳送到執行中的程式，返回值不是零。否則，返回值是零。如果先前啟動的程式仍在執行，且沒有指定 FLAG\_STDIN，EmEditor 會先終止該程式 (如果啟用了提示，會先詢問使用者)；如果使用者取消，返回值是零。

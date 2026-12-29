# TEMP\_INFO

用於 [EE\_EDIT\_TEMP](../message/ee_edit_temp) 訊息以及 [EVENT\_TEMP\_SAVING 事件](../event/index) 中。

```cpp
typedef struct _TEMP_INFO {
	size_t cbSize;
	LPCWSTR pszTempText;
	LPCWSTR pszTitle;
	LPCWSTR pszIconPath;
	LPCWSTR pszConfig;
	POINT_PTR ptInitialCaret;
	UINT nID;
	UINT nEncoding;
	UINT nFlags;
} TEMP_INFO;
```

## 成員

`cbSize`

以位元組數表示該資料結構的大小。把這個成員設為 sizeof( TEMP\_INFO ) 在傳送 [EE\_EDIT\_TEMP](../message/ee_edit_temp) 訊息前。

`pszTempText`

指定要開啟一個新文件的記憶體中的臨時文字檔案。

`pszTitle`

指定新文件的標題。不能指定 NULL。

`pszIconPath`

指定用於新文件的圖示的路徑以及檔案名稱。如果沒有圖示，請指定空字串 (`L""`)。不能指定 NULL。

`pszConfig`

指定新文件應使用的組態名稱。

`ptInitialCaret`

指定初始游標位置。

`nID`

指定一個 ID 當您想要啟動或關閉臨時文字檔案時。

`nEncoding`

指定檔案的編碼。

`nFlags`

指定下列值之一。

| 值 | 含義 |
| --- | --- |
| TEMP\_INFO\_OPEN | 開啟一個臨時文字檔案如果 nID 為零。啟動已存在的臨時文字檔案如果 nID 不是零。 |
| TEMP\_INFO\_CLOSE | 關閉用 nID 指定的臨時文字檔案。 |
| TEMP\_INFO\_SAVE | 儲存用 nID 指定的臨時文字檔案。 |
| TEMP\_INFO\_NO\_ID | 開啟一個臨時文字檔案，不設定 ID。使用此旗標開啟的文件可以在使用者選擇 **「檔案」** 功能表中的 **「另存新檔」** 時儲存到檔案中。 |

在 [EVENT\_TEMP\_SAVING](../event/index) 事件中，如果 nID 指定的臨時文字檔案正在被關閉，則此欄位為 TEMP\_INFO\_QUIT。[EE\_EDIT\_TEMP](../message/ee_edit_temp) 訊息會忽略 TEMP\_INFO\_QUIT。

## 支援版本

支援 EmEditor 9.00 或之後的版本。

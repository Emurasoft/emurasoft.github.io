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

以邏輯座標指定初始游標位置。如果您不想移動游標，請將兩個成員都設為 INT\_MIN。

`nID`

當您想要啟動、儲存或關閉臨時文字檔案時，指定一個 ID。

`nEncoding`

指定檔案的編碼。

`nFlags`

指定下列值之一。

| 值 | 含義 |
| --- | --- |
| TEMP\_INFO\_OPEN | 開啟一個臨時文字檔案如果 nID 為零。啟動已存在的臨時文字檔案如果 nID 不是零。 |
| TEMP\_INFO\_CLOSE | 關閉用 nID 指定的臨時文字檔案。 |
| TEMP\_INFO\_SAVE | 如果用 nID 指定的臨時文字檔案已修改，則儲存它。 |
| TEMP\_INFO\_NO\_ID | 開啟一個臨時文字檔案，不設定 ID。使用此旗標開啟的文件可以在使用者選擇 **「檔案」** 功能表中的 **「另存新檔」** 時儲存到檔案中。標題和圖示會被忽略。 |

在 [EVENT\_TEMP\_SAVING](../event/index) 事件中，儲存文字時，此欄位為 0。因為文字正在被關閉而儲存時，此欄位為 TEMP\_INFO\_CLOSED。nID 指定的臨時文字檔案被關閉時，此欄位為 TEMP\_INFO\_QUIT。如果是 TEMP\_INFO\_QUIT，`pszTempText` 為 NULL。[EE\_EDIT\_TEMP](../message/ee_edit_temp) 訊息會忽略 TEMP\_INFO\_QUIT。

## 支援版本

支援 EmEditor 9.00 或之後的版本。

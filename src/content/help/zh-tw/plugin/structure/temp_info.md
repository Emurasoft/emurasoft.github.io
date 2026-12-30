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

以位元組數表示該資料結構的大小。在傳送 [EE\_EDIT\_TEMP](../message/ee_edit_temp) 訊息之前，把這個成員設為 sizeof( TEMP\_INFO )。

`pszTempText`

指定要作為新文件開啟的記憶體中的臨時文字。不能指定 NULL。若要開啟空文件，請指定空字串 (`L""`)。

`pszTitle`

指定新文件的標題。不能指定 NULL。

`pszIconPath`

指定用於新文件的圖示的路徑以及檔案名稱。如果沒有圖示，請指定空字串 (`L""`)。不能指定 NULL。

`pszConfig`

指定新文件應使用的組態名稱。如果此值為 NULL 或組態不存在，則使用新檔案的組態。

`ptInitialCaret`

以邏輯座標指定初始游標位置。如果您不想移動游標，請將兩個成員都設為 INT\_MIN。

`nID`

當您想要啟動、儲存或關閉臨時文字時，指定一個 ID。在這些情況下，ID 不能是 0。

`nEncoding`

指定檔案的編碼。如果此值為 0，則使用新檔案的編碼。

`nFlags`

指定下列值之一。

| 值 | 含義 |
| --- | --- |
| TEMP\_INFO\_OPEN | 如果 nID 為零，開啟一個臨時文字。如果 nID 不是零，啟用已存在的臨時文字。 |
| TEMP\_INFO\_CLOSE | 關閉用 nID 指定的臨時文字。 |
| TEMP\_INFO\_SAVE | 如果用 nID 指定的臨時文字已修改，則儲存它。 |
| TEMP\_INFO\_NO\_ID | 開啟一個臨時文字，不設定 ID。使用此旗標開啟的文件可以在使用者選擇 **「檔案」** 功能表中的 **「另存新檔」** 時儲存到檔案中。標題和圖示會被忽略。支援 25.4.3 或之後的版本。 |
| TEMP\_INFO\_ALLOW\_SAVE\_AS | 可以與 TEMP\_INFO\_OPEN 組合使用。文件會保留其 ID，但 **「檔案」** 功能表中的 **「儲存」** 和 **「另存新檔」** 會儲存到檔案中，而不是傳回文字。已儲存的文件不再是臨時文字。支援 26.5.1 或之後的版本。 |

在 [EVENT\_TEMP\_SAVING](../event/index) 事件中，儲存文字時，此欄位為 0。因為文字正在被關閉而儲存時，此欄位為 TEMP\_INFO\_CLOSED。nID 指定的臨時文字被關閉時，此欄位為 TEMP\_INFO\_QUIT。如果是 TEMP\_INFO\_QUIT，`pszTempText` 為 NULL。[EE\_EDIT\_TEMP](../message/ee_edit_temp) 訊息會忽略 TEMP\_INFO\_QUIT。

## 支援版本

支援 EmEditor 9.00 或之後的版本。

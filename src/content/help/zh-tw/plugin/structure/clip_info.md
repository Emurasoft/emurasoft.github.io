# CLIP\_INFO

用於 [EE\_CLIP\_HISTORY](../message/ee_clip_history) 訊息。

```cpp
typedef struct _CLIP_INFO {
	size_t cbSize;
	LPWSTR pszBuf;
	UINT cchBuf;
	UINT iPos;
	UINT nAction;
	UINT nFlags;
} CLIP_INFO;
```

## 成員

`cbSize`

以位元組為單位的資料結構大小。在傳送 [EE\_CLIP\_HISTORY](../message/ee_clip_history) 訊息之前，把這個成員設為sizeof( CLIP\_INFO )。

`pszBuf`

指定接收文字的緩衝區，或要插入的文字。

`cchBuf`

指定以字元為單位的緩衝區大小，包括終止空字元。使用 CI\_GET\_CLIP 時，如果此值為 0，則只會返回必需的大小，並且 `pszBuf` 可以是 NULL。如果緩衝區太小，無法容納剪貼簿記錄的項目，則不會複製文字。

`iPos`

指定剪貼簿歷史記錄中的一個位置。當 `nAction` 指定 CI\_GET\_CLIP 時，如果指定了 (UINT)-1，會檢索實際的剪貼簿內容而不是從剪貼簿記錄中獲取。如果剪貼簿記錄為空，返回值是 -1。

`nAction`

指定下列值之一。

| 值 | 含義 |
| --- | --- |
| CI\_GET\_CLIP | 在剪貼簿歷史記錄中的指定位置處檢索文字。 |
| CI\_INSERT\_CLIP | 在剪貼簿歷史記錄中的指定位置處插入文字。 |
| CI\_REMOVE\_CLIP | 在剪貼簿歷史記錄中的指定位置處刪除文字。 |
| CI\_GET\_CLIP\_POS | 在剪貼簿歷史記錄中檢索目前的位置。 |
| CI\_SET\_CLIP\_POS | 在剪貼簿歷史記錄中設定目前的位置。 |
| CI\_ROTATE\_CLIP | 輪換剪貼簿歷史記錄。如果 `iPos` 為正值，第一個項目會移到末尾。如果 `iPos` 為負值 (例如 (UINT)-1)，最後一個項目會移到開頭。在 26.5.3 和更早的版本中，CI\_ROTATE\_CLIP 會損壞被移動項目的文字。請改用 CI\_MOVE\_CLIP。 |
| CI\_MOVE\_CLIP | 把剪貼簿歷史記錄中的指定位置移動到另一個位置。支援 20.1 或之後的版本。 |
| CI\_GET\_CLIP\_TYPE | 在 `nFlags` 欄位中檢索指定位置的剪貼簿格式，而不檢索文字。支援 22.0 或之後的版本。 |
| CI\_CLIP\_AVAILABLE | 如果剪貼簿歷史記錄中的指定位置有可用的文字，則返回 TRUE。如果 `nFlags` 包含 CI\_FLAG\_HTML，則在有可用的 HTML 文字時返回 TRUE。如果該位置不存在，則返回 -1，因此請將返回值與 TRUE 比較。支援 21.0 或之後的版本。 |

`nFlags`

當 nAction 是 CI\_INSERT\_CLIP 時，這個值指定要插入的文字的格式。當 nAction 是 CI\_REMOVE\_CLIP 時，請指定 SEL\_TYPE\_CHAR 來刪除項目。SEL\_TYPE\_LINE 或 SEL\_TYPE\_BOX 會將這種格式的項目變更為一般文字，而不會刪除項目。當 nAction 是 CI\_GET\_CLIP 或 CI\_GET\_CLIP\_TYPE 時，這個值被實際的剪貼簿格式所填充。當 nAction 是 CI\_MOVE\_CLIP 時，這個值則是目標位置。否則，除了下面列出的旗標之外，這個值必須是零。如果需要格式，它會是下列值之一。

| 值 | 含義 |
| --- | --- |
| SEL\_TYPE\_CHAR | 剪貼簿格式是標準文字。 |
| SEL\_TYPE\_LINE | 剪貼簿格式是文字行。 |
| SEL\_TYPE\_BOX | 剪貼簿格式是文字的垂直選取範圍。 |
| SEL\_TYPE\_CELL | 剪貼簿格式是 CSV 文件的儲存格。 |
| SEL\_TYPE\_TSV | 剪貼簿中有從 Excel 等試算表程式複製的儲存格。只有當 `iPos` 為 (UINT)-1 時才會返回此值。 |

除非 nAction 是 CI\_MOVE\_CLIP，否則下列值可以與這個欄位組合。

| 值 | 含義 |
| --- | --- |
| CI\_FLAG\_NO\_UPDATE\_REAL\_CLIP | 防止目前的真正的剪貼簿上的內容被剪貼簿歷史記錄所取代。 |
| CI\_FLAG\_HTML | 當 nAction 是 CI\_GET\_CLIP 時，檢索 HTML 文字而不是純文字；當 nAction 是 CI\_CLIP\_AVAILABLE 時，檢查 HTML 文字。支援 21.0 或之後的版本。當 `iPos` 為 (UINT)-1 時，此旗標不會檢索 HTML 文字。 |

## 支援版本

支援 EmEditor 9.00 或之後的版本。

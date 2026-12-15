# Editor\_RemoveClip

在剪貼簿記錄上的指定位置處刪除文字。您能直接用該內嵌函式或明確地發送 [EE\_CLIP\_HISTORY](../message/ee_clip_history)
消息。

```cpp
UINT Editor_RemoveClip( HWND hwnd, UINT iPos, UINT nFlags );
```

## 參數

`hwnd`

指定 EmEditor 視圖或框架的視窗控制代碼。

`iPos`

指定剪貼簿記錄上的位置。

`nFlags`

指定下列值之一。

|     |     |
| --- | --- |
| SEL\_TYPE\_CHAR | 從剪貼簿記錄中刪除該項目。 |
| SEL\_TYPE\_LINE | 如果該項目是文字行，則將其變更為標準文字。該項目不會被刪除。 |
| SEL\_TYPE\_BOX | 如果該項目是文字的垂直選區，則將其變更為標準文字。該項目不會被刪除。 |

## 返回值

返回值是剪貼簿記錄上文字被刪除的位置。如果消息沒有成功，返回值是 -1。

## 支持版本

支持 EmEditor 9.00 或之後的版本。

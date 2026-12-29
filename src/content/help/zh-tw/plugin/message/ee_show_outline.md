# EE\_SHOW\_OUTLINE

顯示或隱藏大綱。您能明確地傳送該訊息或用 [Editor\_ShowOutline](../macro/editor_showoutline) 內嵌函式。

```cpp
EE_SHOW_OUTLINE
wParam = (WPARAM) (INT_PTR) nFlags;
lParam = 0;
```

## 參數

`nFlags`

指定下列值之一。

| 值 | 含義 |
| --- | --- |
| SHOW\_OUTLINE\_SHOW | 顯示大綱。 |
| SHOW\_OUTLINE\_HIDE | 隱藏大綱。 |

## 返回值

不使用返回值。

如果文件以磁碟式模式開啟 (EI\_IS\_LARGE\_DOC 返回 TRUE) 或處於快速檢視模式，則不執行任何動作。

此設定不會儲存。切換到其他文件時，EmEditor 會重新使用該文件的組態設定。若要保留大綱，請在 EVENT\_DOC\_SEL\_CHANGED 中傳送此訊息。

## 支援版本

支援 EmEditor 6.00 或之後的版本。

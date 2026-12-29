# EE\_CLIP\_HISTORY

操控剪貼簿記錄。您能明確地傳送該訊息或用 [Editor\_GetClip](../macro/editor_getclip)， [Editor\_GetClipPos](../macro/editor_getclippos)， [Editor\_InsertClip](../macro/editor_insertclip)，
[Editor\_RemoveClip](../macro/editor_removeclip)， [Editor\_RotateClip](../macro/editor_rotateclip)，或 [Editor\_SetClipPos](../macro/editor_setclippos) 內嵌函式。

```cpp
EE_CLIP_HISTORY
wParam = 0;
lParam = (LPARAM) (CLIP_INFO*) pCI;
```

## 參數

`pCI`

指標指向 [CLIP\_INFO](../structure/clip_info) 結構。

## 返回值

如果訊息沒有成功傳送，那麼返回值是 -1。如果訊息傳送成功，那麼返回值取決於 CLIP\_INFO 結構的 nAction 參數所指定的值。如果 nAction 參數是 CI\_GET\_CLIP，那麼返回值則是接收文字所需的 pszBuf 緩衝區大小 (以字元數表示，包括終止空字元)。如果 nAction 參數是 CI\_INSERT\_CLIP，那返回值是剪貼簿記錄中新文字被插入的位置。如果 nAction 參數是 CI\_REMOVE\_CLIP，那返回值便是剪貼簿記錄中文字被刪除的位置。如果 nAction 參數是 CI\_GET\_CLIP\_POS，那返回值是剪貼簿記錄中的目前位置。如果 nAction 參數是 CI\_SET\_CLIP\_POS，那返回值是剪貼簿記錄中的新位置 (位置最多限制到最後一個項目)。如果 nAction 參數是 CI\_ROTATE\_CLIP，那返回值是 1。正的 iPos 會把第一個項目移到末尾，負的 iPos 會把最後一個項目移到開頭。如果 nAction 參數是 CI\_MOVE\_CLIP，那返回值是 1。如果 nAction 參數是 CI\_GET\_CLIP\_TYPE，那返回值是 TRUE，nFlags 成員會接收選取類型。如果 nAction 參數是 CI\_CLIP\_AVAILABLE，若指定位置的文字可用，返回值是 TRUE，若不可用，是 FALSE，若該位置不存在，是 -1。請將返回值與 TRUE 比較。

在 26.5.3 和更早的版本中，CI\_ROTATE\_CLIP 會損壞被移動項目的文字。請改用 CI\_MOVE\_CLIP。

## 支援版本

支援 EmEditor 9.00 或之後的版本

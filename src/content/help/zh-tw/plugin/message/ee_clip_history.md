# EE\_CLIP\_HISTORY

操控剪貼簿記錄。您能明確地發送該消息或通過用 [Editor\_GetClip](../macro/editor_getclip)， [Editor\_GetClipPos](../macro/editor_getclippos)， [Editor\_InsertClip](../macro/editor_insertclip)，
[Editor\_RemoveClip](../macro/editor_removeclip)， [Editor\_RotateClip](../macro/editor_rotateclip)，或 [Editor\_SetClipPos](../macro/editor_setclippos) 內嵌函式。

```cpp
EE_CLIP_HISTORY
wParam = 0;
lParam = (LPARAM) (CLIP_INFO*) pCI;
```

## 參數

`pCI`

指針指向 [CLIP\_INFO](../structure/clip_info) 結構。

## 返回值

如果消息沒有成功發送，那么返回值是 -1。如果消息發送成功，那么返回值取決于 CLIP\_INFO 結構的 nAction 參數所指定的值。如果 nAction 參數是 CI\_GET\_CLIP，那么返回值則是以位元數表示的 pszBuf 緩沖區大小，這個緩沖區被用來需要包括終止空字符的文本。如果 nAction 參數是 CI\_INSERT\_CLIP，那返回值是剪貼簿記錄中新文本被插入的位置。如果 nAction 參數是 CI\_REMOVE\_CLIP，那返回值便是剪貼簿記錄中文本被刪除的位置。如果 nAction 參數是 CI\_GET\_CLIP\_POS，那返回值是剪貼簿記錄中的當前位置。如果 nAction 參數是 CI\_SET\_CLIP\_POS，那返回值是剪貼簿記錄中的新位置 (位置最多限制到最後一個項目)。如果 nAction 參數是 CI\_ROTATE\_CLIP，那返回值是 1。正的 iPos 會把第一個項目移到末尾，負的 iPos 會把最後一個項目移到開頭。如果 nAction 參數是 CI\_MOVE\_CLIP，那返回值是 1。如果 nAction 參數是 CI\_GET\_CLIP\_TYPE，那返回值是 TRUE，nFlags 成員會接收選取類型。如果 nAction 參數是 CI\_CLIP\_AVAILABLE，若指定位置的文本可用，返回值是 TRUE，否則是 FALSE。

## 支持版本

支持 EmEditor 9.00 或之後的版本

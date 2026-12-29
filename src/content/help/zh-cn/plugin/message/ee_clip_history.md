# EE\_CLIP\_HISTORY

操控剪贴板记录。你能明确地发送该消息或用 [Editor\_GetClip](../macro/editor_getclip)， [Editor\_GetClipPos](../macro/editor_getclippos)， [Editor\_InsertClip](../macro/editor_insertclip)，
[Editor\_RemoveClip](../macro/editor_removeclip)， [Editor\_RotateClip](../macro/editor_rotateclip)，或 [Editor\_SetClipPos](../macro/editor_setclippos) 内联函数。

```cpp
EE_CLIP_HISTORY
wParam = 0;
lParam = (LPARAM) (CLIP_INFO*) pCI;
```

## 参数

`pCI`

指针指向 [CLIP\_INFO](../structure/clip_info) 结构。

## 返回值

如果消息没有成功发送，那么返回值是 -1。如果消息发送成功，那么返回值取决于 CLIP\_INFO 结构的 nAction 参数所指定的值。如果 nAction 参数是 CI\_GET\_CLIP，那么返回值是接收文本（包括终止空字符）所需的 pszBuf 缓冲区的大小（以字符为单位）。如果 nAction 参数是 CI\_INSERT\_CLIP，那返回值是剪贴板记录中新文本被插入的位置。如果 nAction 参数是 CI\_REMOVE\_CLIP，那返回值便是剪贴板记录中文本被删除的位置。如果 nAction 参数是 CI\_GET\_CLIP\_POS，那返回值是剪贴板记录中的当前位置。如果 nAction 参数是 CI\_SET\_CLIP\_POS，那返回值是剪贴板记录中的新位置（该位置不会超过最后一项）。如果 nAction 参数是 CI\_ROTATE\_CLIP，那返回值是 1。iPos 为正值时把第一项移到末尾，为负值时把最后一项移到开头。如果 nAction 参数是 CI\_MOVE\_CLIP，那返回值是 1。如果 nAction 参数是 CI\_GET\_CLIP\_TYPE，那返回值是 TRUE，并且 nFlags 成员接收选区类型。如果 nAction 参数是 CI\_CLIP\_AVAILABLE，如果指定位置的文本可用，那返回值是 TRUE；如果不可用，是 FALSE；如果该位置不存在，是 -1。请将返回值与 TRUE 进行比较。

在 26.5.3 及更早的版本中，CI\_ROTATE\_CLIP 会损坏被移动条目的文本。请改用 CI\_MOVE\_CLIP。

## 支持版本

支持 EmEditor 9.00 或之后的版本。

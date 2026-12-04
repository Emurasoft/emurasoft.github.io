# EE\_CLIP\_HISTORY

クリップボードの履歴を操作します。このメッセージを直接送るか、または [Editor\_GetClip](../macro/editor_getclip)、 [Editor\_GetClipPos](../macro/editor_getclippos)、 [Editor\_InsertClip](../macro/editor_insertclip)、 [Editor\_RemoveClip](../macro/editor_removeclip)、 [Editor\_RotateClip](../macro/editor_rotateclip)、または
[Editor\_SetClipPos](../macro/editor_setclippos) インライン関数を使うことができます。

```cpp
EE_CLIP_HISTORY
wParam = 0;
lParam = (LPARAM)(HINSTANCE)hInstance;
```

## パラメーター

_pTI_

[CLIP\_INFO 構造体](../structure/clip_info) へのポインターを指定します。

## 戻り値

メッセージが失敗すると、戻り値は -1 になります。メッセージが成功すると、戻り値はCLIP\_INFO 構造体の nAction パラメーターとして指定した値に依存します。nAction パラメーターが CI\_GET\_CLIP の場合、戻り値は、テキストを受信するために必要な pszBuf バッファーの終端 NULL 文字を含めた文字単位のサイズになります。nAction パラメーターが
CI\_INSERT\_CLIP の場合、戻り値は、新しいテキストが入力されたクリップボード履歴の位置なります。nAction パラメーターが CI\_REMOVE\_CLIP の場合、戻り値は、テキストが削除されたクリップボード履歴の位置になります。nAction パラメーターが CI\_GET\_CLIP\_POS の場合、戻り値はクリップボード履歴の現在の位置になります。もし nAction パラメーターが CI\_SET\_CLIP\_POS の場合、戻り値はクリップボード履歴の古い位置になります。もし
nAction パラメーターが CI\_ROTATE\_CLIP の場合、戻り値は 1 になります。

## バージョン

Version 9.00 以上で利用できます。

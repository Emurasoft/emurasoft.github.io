# Editor\_GetSelTextA

檢索被選取的 ANSI 文字。您能直接用該內嵌函式或明確地發送 [EE\_GET\_SEL\_TEXTA](../message/ee_get_sel_texta) 消息。

```cpp
UINT_PTR Editor_GetSelTextA( HWND hwnd, UINT_PTR nBufferSize, LPSTR szBuffer );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nBufferSize`

以位元組為單位指定最大的字元數來複製到緩衝區，包括空字元。

`szBuffer`

指標至會接收文字的緩衝區。

## 返回值

如果 `nBufferSize` 為零，那麼以位元組為單位的返回值是一個會接收文字的緩衝區的必需大小。如果 `nBufferSize` 為非零，不使用返回值。

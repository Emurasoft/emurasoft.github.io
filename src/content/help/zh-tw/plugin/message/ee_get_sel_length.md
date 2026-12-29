# EE\_GET\_SEL\_LENGTH

檢索選取文字的長度。您可以明確傳送此訊息，或使用 [Editor\_GetSelLength](../macro/editor_getsellength) 內嵌函式。

```cpp
EE_GET_SEL_LENGTH
wParam = (WPARAM) (size_t) nMaxLen;
lParam = (LPARAM) 0;
```

## 參數

`nMaxLen`

指定最大長度。如果長度超過此值，則返回此值。如果此參數為 0，則不限制長度。在多重選取時，返回值可能會大於此值。在快速檢視模式中，如果選取超過 67,108,864 個字元，則會返回此值，因此如果此參數為 0，返回值為 0。

## 返回值

返回值為所選取文字的長度。

## 版本

支援 EmEditor Professional 26.1 或之後的版本。

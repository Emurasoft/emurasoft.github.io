# EE\_GET\_SEL\_LENGTH

檢索選取文字的長度。您可以明確傳送此訊息，或使用 [Editor\_GetSelLength](../macro/editor_getsellength) 內嵌函式。

```cpp
EE_GET_SEL_LENGTH
wParam = (WPARAM) (size_t) nMaxLen;
lParam = (LPARAM) 0;
```
## 參數

`nMaxLen`

指定最大長度。如果長度超過此值，則返回此值。如果此參數為 0，則不限制長度。

## 返回值

返回值為所選取文字的長度。

## 版本

支援 EmEditor Professional 26.1 或更新版本。

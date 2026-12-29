# EE\_KEYBOARD\_PROP

顯示指定命令 ID 和組態的鍵盤屬性。您能明確地傳送該訊息或用
[Editor\_KeyboardProp](../macro/editor_keyboardprop) 內嵌函式。

```cpp
EE_KEYBOARD_PROP
wParam = (WPARAM)(UINT)nCmdID;
lParam = (LPARAM)(LPCWSTR)pszConfigName;
```

## 參數

`nCmdID`

給鍵盤屬性上的初始選取範圍指定命令 ID。

`pszConfigName`

指定 EmEditor 顯示鍵盤屬性的組態。如果此值為 NULL，則會顯示所有組態的鍵盤設定。

## 返回值

如果使用者在鍵盤屬性上選擇 OK，返回值是 TRUE。如果使用者選擇 Cancel，返回值是 FALSE。

## 支援版本

支援 EmEditor 7.00 或之後的版本。

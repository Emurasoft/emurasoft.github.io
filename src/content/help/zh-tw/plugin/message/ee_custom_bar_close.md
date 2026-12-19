# EE\_CUSTOM\_BAR\_CLOSE

關閉自訂顯示條。您能明確地傳送該訊息或用
[Editor\_CustomBarClose](../macro/editor_custombarclose) 內嵌函式。

```cpp
EE_CUSTOM_BAR_CLOSE
wParam = nCustomBarID;
lParam = 0;
```

## 參數

`nCustomBarID`

指定要關閉的自訂顯示條。這是從 EE\_CUSTOM\_BAR\_OPEN 訊息中得到的返回值。

## 返回值

如果訊息成功，返回值為 TRUE。如果訊息不成功，返回值是 FALSE。

## 支援版本

支援 EmEditor 6.00 或之後的版本。

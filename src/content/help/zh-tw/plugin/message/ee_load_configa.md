# EE\_LOAD\_CONFIGA

重新載入由一個 ANSI 字串指定名稱的組態。您能明確地發送該消息或用
[Editor\_LoadConfigA](../macro/editor_loadconfiga)
內嵌函式。

```cpp
EE_LOAD_CONFIGA
wParam = 0;
lParam = (LPARAM) (LPCSTR) szConfigName;
```

## 參數

`szConfigName`

指定要重新載入的組態名稱。

## 返回值

如果組態存在並已重新載入，返回 TRUE；如果組態不存在，返回 FALSE。

# EE\_LOAD\_CONFIGW

重新載入由一個 Unicode 字符串指定名稱的配置。您能明確地發送該消息或用
[Editor\_LoadConfigW](../macro/editor_loadconfigw)
內嵌函式。

```cpp
EE_LOAD_CONFIGW
wParam = 0;
lParam = (LPARAM) (LPCWSTR) szConfigName;
```

## 參數

`szConfigName`

指定要重新載入的配置名稱。

## 返回值

如果配置存在並已重新載入，返回 TRUE；如果配置不存在，返回 FALSE。
